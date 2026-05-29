import { useState, useMemo, useRef, useEffect } from 'react';
import L from 'leaflet';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

import EmptyState from './EmptyState.jsx';
import { getMarkerPosition } from '../utils/projectHelpers.js';
import logoSymbol from '../assets/brand/logo-symbol.png';

/* ── 지도 뷰 동기화 ─────────────────────────────────── */
function MapFlyTo({ position }) {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.flyTo(position, 11, { duration: 0.9 });
    }
  }, [position, map]);
  return null;
}

/* ── 커스텀 줌 컨트롤 ──────────────────────────────── */
function MapZoomControl() {
  const map = useMap();
  return (
    <div className="pmap-zoom-control">
      <button type="button" onClick={() => map.zoomIn()} aria-label="Zoom in" className="pmap-zoom-btn">+</button>
      <button type="button" onClick={() => map.zoomOut()} aria-label="Zoom out" className="pmap-zoom-btn">−</button>
    </div>
  );
}

/* ── 지역 목록 ─────────────────────────────────────── */
const ALL_REGIONS = ['전체', '서울', '경기', '인천', '충청', '호남', '영남', '강원', '제주', '기타'];

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

/* ── 메인 컴포넌트 ─────────────────────────────────── */
export default function ProjectMapPanel({ items = [] }) {
  const [activeRegion, setActiveRegion] = useState('전체');
  const [activeProject, setActiveProject] = useState(null);
  const [flyTarget, setFlyTarget] = useState(null);
  const listRef = useRef(null);

  /* 지역 집계 */
  const regionCounts = useMemo(() => {
    const counts = {};
    ALL_REGIONS.forEach(r => { counts[r] = 0; });
    items.forEach(p => {
      const r = p.region || '기타';
      if (counts[r] !== undefined) counts[r]++;
      counts['전체']++;
    });
    return counts;
  }, [items]);

  /* 필터된 리스트 */
  const filteredItems = useMemo(() => {
    if (activeRegion === '전체') return items;
    return items.filter(p => (p.region || '기타') === activeRegion);
  }, [items, activeRegion]);

  /* 마커 위치 계산 */
  const positionedProjects = useMemo(() => {
    const regionCounters = {};
    return items.map(project => {
      const region = project.region || '기타';
      if (regionCounters[region] === undefined) {
        regionCounters[region] = 0;
      } else {
        regionCounters[region]++;
      }
      return { ...project, position: getMarkerPosition(region, regionCounters[region]) };
    });
  }, [items]);

  /* 마커 아이콘 */
  const projectIcons = useMemo(() => {
    const icons = {};
    positionedProjects.forEach(project => {
      const isActive = activeProject?.id === project.id;
      const isOngoing = project.status === '진행';
      const statusKey = isOngoing ? 'ongoing' : 'done';
      const statusLabel = isOngoing ? '진행중' : '완료';

      const isNorth = project.position[0] > 36.8;
      const cardClass = isNorth ? 'pmap-hover-card pmap-hover-card--bottom' : 'pmap-hover-card';

      icons[project.id] = L.divIcon({
        className: 'pmap-marker-icon',
        html: `
          <div class="pmap-pin-shell pmap-pin-shell--${statusKey}${isActive ? ' pmap-pin-shell--active' : ''}">
            <div class="pmap-pin" aria-hidden="true">
              <span class="pmap-pin-symbol">
                <img src="${logoSymbol}" class="pmap-pin-logo-img" alt="태일씨앤티 로고" />
              </span>
            </div>
          </div>
          <article class="${cardClass}">
            <span class="pmap-hover-region pmap-hover-region--${statusKey}">${escapeHtml(project.region || '기타')} · ${statusLabel}</span>
            <h3>${escapeHtml(project.title)}</h3>
            ${project.client && project.client !== '.' ? `<p>${escapeHtml(project.client)}</p>` : ''}
          </article>
        `,
        iconSize: [32, 42],
        iconAnchor: [16, 40],
      });
    });
    return icons;
  }, [positionedProjects, activeProject]);

  /* 프로젝트 선택 */
  const handleSelectProject = (project) => {
    setActiveProject(project);
    setFlyTarget(project.position);
  };

  /* 리스트 내 활성 카드로 스크롤 */
  useEffect(() => {
    if (!activeProject || !listRef.current) return;
    const el = listRef.current.querySelector(`[data-id="${activeProject.id}"]`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [activeProject]);

  /* 지역 변경 시 첫 항목 선택 초기화 */
  const handleRegionChange = (region) => {
    setActiveRegion(region);
    setActiveProject(null);
    setFlyTarget(null);
  };

  const defaultCenter = [36.4, 127.8];
  const defaultZoom = 7;

  return (
    <div className="pmap-root">

      {/* ── 왼쪽 패널 ── */}
      <aside className="pmap-panel">

        {/* 지역 필터 */}
        <div className="pmap-region-bar">
          {ALL_REGIONS.filter(r => regionCounts[r] > 0 || r === '전체').map(region => (
            <button
              key={region}
              type="button"
              className={`pmap-region-btn${activeRegion === region ? ' is-active' : ''}`}
              onClick={() => handleRegionChange(region)}
            >
              <span>{region}</span>
              {regionCounts[region] > 0 && (
                <em>{regionCounts[region]}</em>
              )}
            </button>
          ))}
        </div>

        {/* 요약 */}
        <div className="pmap-panel-summary">
          <span className="pmap-panel-count">
            <strong>{filteredItems.length}</strong>건
          </span>
          <span className="pmap-panel-label">
            {activeRegion === '전체' ? '전체 프로젝트' : `${activeRegion} 지역`}
          </span>
        </div>

        {/* 프로젝트 리스트 */}
        <div className="pmap-list" ref={listRef}>
          {filteredItems.length === 0 ? (
            <EmptyState variant="map">해당 지역의 프로젝트가 없습니다.</EmptyState>
          ) : (
            filteredItems.map(project => {
              const isActive = activeProject?.id === project.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  data-id={project.id}
                  className={`pmap-card${isActive ? ' is-active' : ''}`}
                  onClick={() => handleSelectProject(
                    positionedProjects.find(p => p.id === project.id) || project
                  )}
                >
                  <div className="pmap-card-body">
                    <div className="pmap-card-meta">
                      <span className="pmap-card-region">{project.region || '기타'}</span>
                      <span className={`pmap-card-status pmap-card-status--${project.status === '진행' ? 'ongoing' : 'done'}`}>
                        {project.status === '진행' ? '진행중' : '완료'}
                      </span>
                    </div>
                    <h3 className="pmap-card-title">{project.title}</h3>
                    {project.client && project.client !== '.' && (
                      <p className="pmap-card-client">{project.client}</p>
                    )}
                  </div>
                  <div className="pmap-card-arrow" aria-hidden="true">›</div>
                </button>
              );
            })
          )}
        </div>
      </aside>

      {/* ── 오른쪽 지도 ── */}
      <div className="pmap-map-area">
        {/* 지도 위 상태 배지 */}
        {activeProject && (
          <div className="pmap-active-badge">
            <span className="pmap-active-badge-region">{activeProject.region}</span>
            <span className="pmap-active-badge-title">{activeProject.title}</span>
            <button
              type="button"
              className="pmap-active-badge-close"
              onClick={() => { setActiveProject(null); setFlyTarget(null); }}
              aria-label="선택 해제"
            >✕</button>
          </div>
        )}

        <MapContainer
          center={defaultCenter}
          zoom={defaultZoom}
          zoomControl={false}
          scrollWheelZoom={true}
          className="pmap-leaflet"
        >
          <TileLayer
            url="https://mt0.google.com/vt/lyrs=m&hl=ko&x={x}&y={y}&z={z}"
            attribution="&copy; Google Maps"
          />

          {positionedProjects.map(project => (
            <Marker
              key={project.id}
              position={project.position}
              icon={projectIcons[project.id]}
              eventHandlers={{
                click: () => {
                  handleSelectProject(project);
                  setActiveRegion(project.region || '기타');
                }
              }}
            />
          ))}

          {flyTarget && <MapFlyTo position={flyTarget} />}
          <MapZoomControl />
        </MapContainer>

        {/* 범례 */}
        <div className="pmap-legend" aria-label="프로젝트 상태 범례">
          <span className="pmap-legend-item">
            <span className="pmap-legend-pin pmap-legend-pin--ongoing" aria-hidden="true" />
            진행중
          </span>
          <span className="pmap-legend-item">
            <span className="pmap-legend-pin pmap-legend-pin--done" aria-hidden="true" />
            완료
          </span>
        </div>
      </div>

    </div>
  );
}
