const MIN_CHANNEL = 13;
const MAX_CHANNEL = 52;
const CHANNEL_WIDTH = 6;
const BASE_FREQUENCY = 395 + 1 / 7;
const MATCH_TOLERANCE = 0.01;

const channelSelect = document.querySelector('#channel');
const frequencyInput = document.querySelector('#frequency');
const frequencyResult = document.querySelector('#frequencyResult');
const channelResult = document.querySelector('#channelResult');
const frequencyMessage = document.querySelector('#frequencyMessage');

for (let channel = MIN_CHANNEL; channel <= MAX_CHANNEL; channel += 1) {
  channelSelect.add(new Option(`${channel}`, channel));
}

function channelToFrequency(channel) {
  return BASE_FREQUENCY + channel * CHANNEL_WIDTH;
}

function showChannelFrequency() {
  if (!channelSelect.value) {
    frequencyResult.textContent = '—';
    return;
  }

  const frequency = channelToFrequency(Number(channelSelect.value));
  frequencyResult.innerHTML = `${frequency.toFixed(6)} <small>MHz</small>`;
}

function showFrequencyChannel() {
  const frequency = Number(frequencyInput.value);
  frequencyMessage.classList.remove('error');

  if (frequencyInput.value.trim() === '') {
    channelResult.textContent = '—';
    frequencyMessage.textContent = '周波数を入力してください';
    return;
  }

  const rawChannel = (frequency - BASE_FREQUENCY) / CHANNEL_WIDTH;
  const nearestChannel = Math.round(rawChannel);
  const inRange = nearestChannel >= MIN_CHANNEL && nearestChannel <= MAX_CHANNEL;

  if (!Number.isFinite(frequency) || !inRange) {
    channelResult.textContent = '—';
    frequencyMessage.textContent = '対応範囲内の周波数を入力してください';
    frequencyMessage.classList.add('error');
    return;
  }

  const center = channelToFrequency(nearestChannel);
  const difference = Math.abs(frequency - center);
  channelResult.innerHTML = `${nearestChannel} <small>ch</small>`;

  if (difference <= MATCH_TOLERANCE) {
    frequencyMessage.textContent = `中心周波数 ${center.toFixed(6)} MHz`;
  } else {
    frequencyMessage.textContent = `最も近いチャンネル（中心周波数との差 ${difference.toFixed(6)} MHz）`;
  }
}

channelSelect.addEventListener('change', showChannelFrequency);
frequencyInput.addEventListener('input', showFrequencyChannel);
