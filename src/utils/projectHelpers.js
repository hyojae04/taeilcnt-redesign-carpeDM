export const regionCoords = {
  '서울': [37.5665, 126.9780],
  '경기': [37.4138, 127.5183],
  '인천': [37.4563, 126.7052],
  '부산': [35.1796, 129.0756],
  '세종': [36.4800, 127.2890],
  '충청': [36.6356, 127.4912],
  '호남': [35.1595, 126.8526],
  '영남': [35.8714, 128.6014],
  '강원': [37.8228, 128.1555],
  '제주': [33.4996, 126.5312],
  '기타': [36.0000, 127.5000]
};

export function getMarkerPosition(region, index) {
  const basePosition = regionCoords[region] || regionCoords['기타'];
  if (index === 0) return basePosition;

  const angle = index * 1.43;
  const radius = 0.045 + (Math.sqrt(index) * 0.024);
  const lat = basePosition[0] + Math.sin(angle) * radius * 1.45;
  const lng = basePosition[1] + Math.cos(angle) * radius * 1.95;

  return [lat, lng];
}
