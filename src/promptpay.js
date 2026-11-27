const QRCode = require('qrcode');

function tlv(id, value) {
  const str = String(value);
  const len = String(str.length).padStart(2, '0');
  return `${id}${len}${str}`;
}

/**
 * Compute CRC16-CCITT (0xFFFF initial, 0x1021 polynomial) required by EMVCo QR.
 */
function crc16(payload) {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

function formatPromptPayTarget(target) {
  const digits = String(target || '').replace(/[^0-9]/g, '');
  if (digits.length === 13) {
    return { tag: '02', value: digits };
  }
  // Thai mobile number 08xxxxxxxx -> 00668xxxxxxxx
  if (digits.length === 10 && digits.startsWith('0')) {
    return { tag: '01', value: `0066${digits.slice(1)}` };
  }
  if (digits.length >= 11 && digits.startsWith('66')) {
    return { tag: '01', value: `00${digits}` };
  }
  return { tag: '01', value: digits };
}

/**
 * Build a standard PromptPay EMVCo QR payload string.
 */
function generatePromptPayPayload(promptpayId, amount) {
  const target = formatPromptPayTarget(promptpayId);
  const merchantAccountInfo = [
    tlv('00', 'A000000677010111'),
    tlv(target.tag, target.value),
  ].join('');

  const parts = [
    tlv('00', '01'), // Payload Format Indicator
    tlv('01', amount > 0 ? '12' : '11'), // Dynamic if amount specified
    tlv('29', merchantAccountInfo),
    tlv('53', '764'), // THB
    tlv('58', 'TH'),
  ];

  if (amount && Number(amount) > 0) {
    parts.push(tlv('54', Number(amount).toFixed(2)));
  }

  const body = parts.join('') + '6304';
  return body + crc16(body);
}

async function generatePromptPayQrDataUrl(promptpayId, amount) {
  const payload = generatePromptPayPayload(promptpayId, amount);
  const qrDataUrl = await QRCode.toDataURL(payload, {
    width: 280,
    margin: 2,
    color: {
      dark: '#111827',
      light: '#ffffff',
    },
  });
  return { payload, qrDataUrl };
}

module.exports = {
  generatePromptPayPayload,
  generatePromptPayQrDataUrl,
};
