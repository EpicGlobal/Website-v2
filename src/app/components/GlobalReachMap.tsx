import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { HEAD, RULE } from '@/app/components/story/tokens';
import { MarketList } from '@/app/components/about/MarketList';
import { countryData } from '@/app/data/markets';
import { motion } from 'framer-motion';
import { geoPath, geoMercator } from 'd3-geo';
import { feature } from 'topojson-client';
import { ZoomIn, ZoomOut, Maximize2, RotateCcw, X } from 'lucide-react';

// Country data with marketplaces

export function GlobalReachMap() {
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);
  // Which corner the country card opens in: away from the cursor (see handleHover).
  // Dec 18 2026 (Brex): the expand button opens a bigger map in a window over the page (X, Esc or a click outside
  // closes it). Inside it, plain scrolling zooms.
  const [expanded, setExpanded] = useState(false);
  const expandedRef = useRef(false);
  const [worldMapData, setWorldMapData] = useState<any>(null);
  const [allCountries, setAllCountries] = useState<any[]>([]);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Refs to avoid stale state in wheel handler
  const zoomRef = useRef(zoom);
  const panRef = useRef(pan);
  
  // Detect current theme
  const [currentTheme, setCurrentTheme] = useState<string>('moon');
  
  useEffect(() => {
    const updateTheme = () => {
      // Check both data-theme attribute and classes
      const themeAttr = document.documentElement.getAttribute('data-theme');
      const hasSoftDarkClass = document.documentElement.classList.contains('soft-dark');
      const hasSunClass = document.documentElement.classList.contains('sun');
      const hasOrangeClass = document.documentElement.classList.contains('orange');
      const hasWaterClass = document.documentElement.classList.contains('water');
      
      // Map CSS classes to semantic theme names
      if (hasSoftDarkClass || themeAttr === 'soft-dark') {
        setCurrentTheme('leaf'); // soft-dark class = LEAF theme (lime green)
      } else if (hasOrangeClass || themeAttr === 'orange') {
        setCurrentTheme('fire'); // orange class = FIRE theme (orange)
      } else if (hasWaterClass || themeAttr === 'water') {
        setCurrentTheme('water'); // water class = WATER theme (emerald)
      } else {
        setCurrentTheme('moon'); // dark class = MOON theme (cyan)
      }
    };
    
    updateTheme();
    
    // Watch for both attribute and class changes
    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'class'],
    });
    
    return () => observer.disconnect();
  }, []);
  
  // Theme-based colors
  const getThemeColors = () => {
    if (currentTheme === 'leaf') {
      return {
        countryFill: '#ADF32D', // Brand lime green for LEAF theme
        countryFillHover: '#9DE01A', // Slightly darker on hover
        countryFillOpacity: 'rgba(173, 243, 45, 0.6)', // Brand lime with opacity
        countryStroke: '#9DE01A', // Darker lime for borders
        markerFill: '#8BC920', // Darker for markers
        markerPulse: 'rgba(173, 243, 45, 0.4)', // Brand lime with opacity
        glowColor: 'rgba(173, 243, 45, 0.9)', // Brand lime glow
      };
    }
    if (currentTheme === 'fire') {
      return {
        countryFill: '#FF9900', // Brand orange
        countryFillHover: '#FF8000', // Slightly darker on hover
        countryFillOpacity: 'rgba(255, 153, 0, 0.6)', // Brand orange with opacity
        countryStroke: '#FF8000', // Darker orange for borders
        markerFill: '#FF6600', // Darker for markers
        markerPulse: 'rgba(255, 153, 0, 0.4)', // Brand orange with opacity
        glowColor: 'rgba(255, 153, 0, 0.9)', // Brand orange glow
      };
    }
    if (currentTheme === 'water') {
      return {
        countryFill: '#10B981', // Emerald-500 for WATER theme
        countryFillHover: '#059669', // Emerald-600
        countryFillOpacity: 'rgba(16, 185, 129, 0.6)', // Emerald with opacity
        countryStroke: '#059669', // Emerald-600 for borders
        markerFill: '#047857', // Emerald-700 for markers
        markerPulse: 'rgba(16, 185, 129, 0.4)', // Emerald with opacity
        glowColor: 'rgba(16, 185, 129, 0.9)', // Emerald glow
      };
    }
    // Default cyan colors for dark/moon theme
    return {
      countryFill: '#22d3ee',
      countryFillHover: '#22d3ee',
      countryFillOpacity: 'rgba(34, 211, 238, 0.6)',
      countryStroke: '#22d3ee',
      markerFill: '#22d3ee',
      markerPulse: 'rgba(34, 211, 238, 0.3)',
      glowColor: 'rgba(34, 211, 238, 0.8)',
    };
  };
  
  const themeColors = getThemeColors();
  
  const projection = geoMercator().scale(145).translate([450, 280]);
  const pathGenerator = geoPath().projection(projection);

  // Sync refs with state
  useEffect(() => { zoomRef.current = zoom; }, [zoom]);
  useEffect(() => { panRef.current = pan; }, [pan]);

  // Map of country codes (world atlas uses numeric codes)
  const countryCodeMap: Record<string, string> = {
    // North America
    '840': 'USA', // United States
    '124': 'CAN', // Canada
    
    // Central America
    '320': 'GTM', // Guatemala
    '484': 'MEX', // Mexico
    
    // South America
    '032': 'ARG', // Argentina
    '170': 'COL', // Colombia
    '152': 'CHL', // Chile
    '604': 'PER', // Peru
    
    // Europe
    '040': 'AUT', // Austria
    '056': 'BEL', // Belgium
    '100': 'BGR', // Bulgaria
    '191': 'HRV', // Croatia
    '196': 'CYP', // Cyprus
    '203': 'CZE', // Czech Republic
    '208': 'DNK', // Denmark
    '233': 'EST', // Estonia
    '246': 'FIN', // Finland
    '250': 'FRA', // France
    '276': 'DEU', // Germany
    '300': 'GRC', // Greece
    '348': 'HUN', // Hungary
    '372': 'IRL', // Ireland
    '380': 'ITA', // Italy
    '428': 'LVA', // Latvia
    '440': 'LTU', // Lithuania
    '442': 'LUX', // Luxembourg
    '470': 'MLT', // Malta
    '528': 'NLD', // Netherlands
    '616': 'POL', // Poland
    '620': 'PRT', // Portugal
    '642': 'ROU', // Romania
    '703': 'SVK', // Slovakia
    '705': 'SVN', // Slovenia
    '724': 'ESP', // Spain
    '752': 'SWE', // Sweden
    '826': 'GBR', // United Kingdom
    
    // APAC
    '036': 'AUS', // Australia
    '356': 'IND', // India
    '392': 'JPN', // Japan
    '458': 'MYS', // Malaysia
    '608': 'PHL', // Philippines
    '702': 'SGP', // Singapore
    '410': 'KOR', // South Korea
    '156': 'CHN', // China
    
    // Middle East & Africa
    '818': 'EGY', // Egypt
    '682': 'SAU', // Saudi Arabia
    '710': 'ZAF', // South Africa
    '784': 'ARE', // United Arab Emirates
  };

  useEffect(() => {
    // The world shapes are the heavy part of this map (download, parse, ~180 animated paths), so they load only
    // when the map is about to scroll into view; the page's text, stats and country list never wait for them.
    // The file is world-atlas@2.0.2 countries-110m (ISC license, public/data/world-atlas-LICENSE.txt), served
    // from this site so the map doesn't depend on another company's server.
    const container = containerRef.current;
    if (!container) return;
    let cancelled = false;
    const load = () => {
      fetch('/data/world-countries-110m.json')
        .then((response) => response.json())
        .then((data) => {
          if (cancelled) return;
          const countries = feature(data, data.objects.countries) as unknown as { features: any[] };
          setWorldMapData(countries);
          setAllCountries(countries.features);
        })
        .catch((error) => console.error('Error loading world map:', error));
    };
    if (!('IntersectionObserver' in window)) {
      load();
      return () => { cancelled = true; };
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          load();
        }
      },
      { rootMargin: '600px 0px' },
    );
    observer.observe(container);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  // Zoom and pan (rewritten Dec 18 2026 after Brex found scroll zoom glitchy). Three bugs were fixed:
  // 1. Units: the cursor position was read in screen pixels, but the map's transform is in viewBox units (900x450),
  //    and the SVG is letterboxed inside its box, so the point under the cursor drifted on every wheel tick.
  //    Now every position goes through the SVG's own screen matrix (toMapPoint).
  // 2. Pan limits: they were centered on 0, but the transform scales from the top-left corner, so zooming toward the
  //    right or bottom half got clamped and the map snapped back. The real range is [VIEW * (1 - zoom), 0].
  // 3. Work per tick: each wheel event set state twice and redrew every country. Wheel input is now collected and
  //    applied once per animation frame. Drag and the +/- buttons use the same math (they used pixels / the corner).
  const VIEW_W = 900;
  const VIEW_H = 450;
  const MIN_ZOOM = 1;
  const MAX_ZOOM = 8;

  const constrainPan = (newPan: { x: number; y: number }, z: number) => ({
    x: Math.min(0, Math.max(VIEW_W * (1 - z), newPan.x)),
    y: Math.min(0, Math.max(VIEW_H * (1 - z), newPan.y)),
  });

  const toMapPoint = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    const ctm = svg?.getScreenCTM();
    if (!svg || !ctm) return null;
    const point = new DOMPoint(clientX, clientY).matrixTransform(ctm.inverse());
    return { x: point.x, y: point.y };
  };

  const frameRef = useRef<number | null>(null);
  const commitView = (z: number, p: { x: number; y: number }) => {
    zoomRef.current = z;
    panRef.current = p;
    if (frameRef.current !== null) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      setZoom(zoomRef.current);
      setPan(panRef.current);
    });
  };
  useEffect(() => () => { if (frameRef.current !== null) cancelAnimationFrame(frameRef.current); }, []);

  // Zoom to newZoom keeping the map point (ax, ay) fixed on screen.
  const zoomAt = (newZoom: number, ax: number, ay: number) => {
    const z = zoomRef.current;
    const p = panRef.current;
    const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, newZoom));
    const px = (ax - p.x) / z;
    const py = (ay - p.y) / z;
    commitView(next, constrainPan({ x: ax - px * next, y: ay - py * next }, next));
  };

  // Native wheel listener (React's onWheel is passive, so it can't stop the page from scrolling).
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const ZOOM_SENSITIVITY = 0.0018;

    const onWheel = (event: WheelEvent) => {
      // On the page, plain scrolling moves the page (Nov 19): zoom only with Ctrl/Cmd + scroll or a trackpad pinch.
      // In the big-map window the page can't scroll, so plain scrolling zooms.
      if (!expandedRef.current && !event.ctrlKey && !event.metaKey) return;
      event.preventDefault();
      const anchor = toMapPoint(event.clientX, event.clientY);
      if (!anchor) return;
      let deltaY = event.deltaY;
      if (event.deltaMode === 1) deltaY *= 16;
      else if (event.deltaMode === 2) deltaY *= 800;
      deltaY = Math.max(-120, Math.min(120, deltaY)); // one notch at a time, however the mouse reports it
      const sensitivity = event.ctrlKey ? ZOOM_SENSITIVITY * 1.8 : ZOOM_SENSITIVITY;
      zoomAt(zoomRef.current * Math.exp(-deltaY * sensitivity), anchor.x, anchor.y);
    };

    container.addEventListener('wheel', onWheel, { passive: false });
    return () => container.removeEventListener('wheel', onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expanded]); // the map box remounts when the big-map window opens or closes, so attach again

  const handleZoomIn = () => zoomAt(zoomRef.current * 1.4, VIEW_W / 2, VIEW_H / 2);
  const handleZoomOut = () => zoomAt(zoomRef.current / 1.4, VIEW_W / 2, VIEW_H / 2);

  const handleReset = () => commitView(1, { x: 0, y: 0 });

  // Big-map window: lock the page scroll, close on Esc, and keep the wheel handler in step through a ref.
  useEffect(() => {
    expandedRef.current = expanded;
    if (!expanded) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [expanded]);

  // Drag to pan, in map units so the map moves exactly with the cursor.
  const dragRef = useRef<{ x: number; y: number } | null>(null);
  const handleMouseDown = (event: React.MouseEvent<SVGSVGElement>) => {
    if (zoomRef.current <= MIN_ZOOM) return; // nothing to pan at full view
    dragRef.current = toMapPoint(event.clientX, event.clientY);
    setIsDragging(true);
  };

  const handleMouseMove = (event: React.MouseEvent<SVGSVGElement>) => {
    const start = dragRef.current;
    if (!start) return;
    const now = toMapPoint(event.clientX, event.clientY);
    if (!now) return;
    const p = panRef.current;
    commitView(zoomRef.current, constrainPan({ x: p.x + now.x - start.x, y: p.y + now.y - start.y }, zoomRef.current));
    dragRef.current = now;
  };

  const handleMouseUp = () => {
    dragRef.current = null;
    setIsDragging(false);
  };

  // One hover handler for the whole map (Dec 3). The country card ignores the mouse (pointer-events-none) so it
  // never steals the hover, and since Dec 18 (Brex) it always sits in the bottom-right corner instead of jumping
  // between corners.
  const handleHover = (event: React.MouseEvent<SVGSVGElement>) => {
    const code = (event.target as Element).closest('[data-country]')?.getAttribute('data-country') ?? null;
    setHoveredCountry((prev) => (prev === code ? prev : code));
  };

  return (
    <div className="bg-gradient-to-br from-white/5 to-white/[0.02] dark:from-white/5 dark:to-white/[0.02] soft-dark:from-white/70 soft-dark:to-white/60 light:from-gray-50 light:to-white orange:from-white/70 orange:to-white/60 leaf:from-white/70 leaf:to-white/60 water:from-white/70 water:to-white/60 backdrop-blur-xl rounded-2xl p-8 border border-white/10 dark:border-white/10 soft-dark:border-white/20 light:border-gray-200 orange:border-white/20 leaf:border-white/20 water:border-white/30">
      <p className="mb-6 text-sm text-gray-400 dark:text-gray-400 soft-dark:text-gray-700 light:text-gray-600 orange:text-[#101828] leaf:text-gray-700 water:text-gray-700"><span className="[@media(pointer:coarse)]:hidden">Hover over a country to see its marketplaces. Use +/− to zoom. Ctrl + scroll also zooms.</span><span className="hidden [@media(pointer:coarse)]:inline">Tap a country to see its marketplaces. Use +/− to zoom.</span></p>

      {/* Map Container. Full screen renders it at the top of the page (a portal): a parent section uses a transform
          for its scroll animation, which would otherwise trap position: fixed inside that section. A same-size
          placeholder keeps the page from jumping while the big-map window is open. */}
      {expanded ? <div aria-hidden="true" className="w-full rounded-xl" style={{ height: '600px' }} /> : null}
      {(() => {
        const mapBox = (
          <div 
            ref={containerRef}
            className={expanded
              ? 'relative w-full flex-1 min-h-0 bg-[#06111c] overflow-hidden overscroll-contain'
              : 'relative w-full bg-gradient-to-br from-slate-900/50 to-slate-800/30 rounded-xl overflow-hidden overscroll-contain'}
            style={{ touchAction: expanded ? 'none' : 'pan-y', height: expanded ? undefined : '600px' }} /* pan-y: a vertical swipe over the map still scrolls the page on phones */
          >
            {/* Animated Background Pulse Effects - Lime Green for soft-dark/LEAF theme */}
            <motion.div
              className="absolute top-0 left-0 h-full soft-dark:block hidden"
              style={{
                background: 'linear-gradient(to right, transparent 0%, transparent 48%, rgba(173, 243, 45, 0.08) 49%, rgba(173, 243, 45, 0.12) 50%, rgba(173, 243, 45, 0.08) 51%, transparent 52%, transparent 100%)',
                width: '200%',
              }}
              animate={{
                x: ['-100%', '0%'],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            
            {/* Animated Background Pulse Effects - Cyan for dark/moon theme */}
            <motion.div
              className="absolute top-0 left-0 h-full dark:block soft-dark:hidden light:hidden orange:hidden water:hidden"
              style={{
                background: 'linear-gradient(to right, transparent 0%, transparent 48%, rgba(6, 182, 212, 0.08) 49%, rgba(6, 182, 212, 0.12) 50%, rgba(6, 182, 212, 0.08) 51%, transparent 52%, transparent 100%)',
                width: '200%',
              }}
              animate={{
                x: ['-100%', '0%'],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            
            {/* Animated Background Pulse Effects - Orange for fire/orange theme */}
            <motion.div
              className="absolute top-0 left-0 h-full orange:block hidden"
              style={{
                background: 'linear-gradient(to right, transparent 0%, transparent 48%, rgba(255, 153, 0, 0.08) 49%, rgba(255, 153, 0, 0.12) 50%, rgba(255, 153, 0, 0.08) 51%, transparent 52%, transparent 100%)',
                width: '200%',
              }}
              animate={{
                x: ['-100%', '0%'],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            
            {/* Animated Background Pulse Effects - Emerald for WATER theme */}
            <motion.div
              className="absolute top-0 left-0 h-full water:block hidden"
              style={{
                background: 'linear-gradient(to right, transparent 0%, transparent 48%, rgba(16, 185, 129, 0.08) 49%, rgba(16, 185, 129, 0.12) 50%, rgba(16, 185, 129, 0.08) 51%, transparent 52%, transparent 100%)',
                width: '200%',
              }}
              animate={{
                x: ['-100%', '0%'],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "linear",
              }}
            />
            
            <svg
              viewBox="0 0 900 450"
              className="w-full h-full relative z-10"
              ref={svgRef}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseOver={handleHover}
              onMouseLeave={() => {
                handleMouseUp();
                setHoveredCountry(null);
              }}
              style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
            >
              {/* Background */}
              <rect x="0" y="0" width="900" height="450" fill="transparent" />
    
              <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
                {/* Grid lines for visual appeal */}
                <g opacity="0.1">
                  {[...Array(18)].map((_, i) => (
                    <line
                      key={`h-${i}`}
                      x1="0"
                      y1={i * 25}
                      x2="900"
                      y2={i * 25}
                      stroke="white"
                      strokeWidth="0.5"
                    />
                  ))}
                  {[...Array(36)].map((_, i) => (
                    <line
                      key={`v-${i}`}
                      x1={i * 25}
                      y1="0"
                      x2={i * 25}
                      y2="450"
                      stroke="white"
                      strokeWidth="0.5"
                    />
                  ))}
                </g>
    
                {/* Country Paths */}
                {worldMapData && (
                  <g>
                    {worldMapData.features.map((feature: any, index: number) => {
                      const country = countryData.find((c) => c.code === countryCodeMap[feature.id]);
                      const isHovered = hoveredCountry === countryCodeMap[feature.id];
                      const pathData = pathGenerator(feature);
                      
                      // Skip if path generation failed
                      if (!pathData) return null;
                      
                      // Filter out French Guiana (France's overseas territory in South America)
                      // French Guiana shares country code 250 with France but is in South America
                      if (feature.id === '254' || feature.id === '250') {
                        try {
                          const bounds = pathGenerator.bounds(feature);
                          if (bounds) {
                            const [[x1, y1], [x2, y2]] = bounds;
                            // French Guiana appears in the western hemisphere on the map (x < 450)
                            // and is relatively small, while mainland France is much larger
                            const width = x2 - x1;
                            const isFrenchGuiana = x1 < 450 && x2 < 500 && width < 40;
                            if (isFrenchGuiana) {
                              return null;
                            }
                          }
                        } catch (e) {
                          // If bounds calculation fails, continue rendering
                        }
                      }
    
                      return (
                        <motion.path
                          key={`${feature.id || 'country'}-${index}`}
                          d={pathData}
                          fill={country ? (isHovered ? themeColors.countryFillHover : themeColors.countryFillOpacity) : 'rgba(100, 116, 139, 0.3)'}
                          stroke={country ? themeColors.countryStroke : 'rgba(148, 163, 184, 0.4)'}
                          strokeWidth={country ? '1.5' : '0.5'}
                          className={country ? 'cursor-pointer transition-all duration-300' : ''}
                          data-country={country ? countryCodeMap[feature.id] : undefined}
                          initial={false}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.05 + index * 0.002 }}
                          style={{
                            filter: isHovered && country ? `drop-shadow(0 0 10px ${themeColors.glowColor})` : 'none',
                          }}
                        />
                      );
                    })}
                  </g>
                )}
    
                {/* Markers for countries */}
                {countryData.map((country, index) => {
                  // Calculate marker positions based on lat/lng with the same projection
                  const markerPositions: Record<string, { lat: number; lng: number }> = {
                    // North America
                    USA: { lat: 40.7608, lng: -111.8910 },
                    CAN: { lat: 56.1304, lng: -106.3468 },
                    
                    // Central America
                    GTM: { lat: 15.7835, lng: -90.2308 },
                    MEX: { lat: 23.6345, lng: -102.5528 },
                    
                    // South America
                    ARG: { lat: -38.4161, lng: -63.6167 },
                    COL: { lat: 4.5709, lng: -74.2973 },
                    CHL: { lat: -33.4489, lng: -70.6693 },
                    PER: { lat: -12.0464, lng: -77.0428 },
                    
                    // Europe
                    AUT: { lat: 47.5162, lng: 14.5501 },
                    BEL: { lat: 50.5039, lng: 4.4699 },
                    BGR: { lat: 42.7339, lng: 25.4858 },
                    HRV: { lat: 45.1000, lng: 15.2000 },
                    CYP: { lat: 35.1264, lng: 33.4299 },
                    CZE: { lat: 49.8175, lng: 15.4729 },
                    DNK: { lat: 56.0057, lng: 10.0904 },
                    EST: { lat: 58.5953, lng: 25.0136 },
                    FIN: { lat: 61.9241, lng: 25.7482 },
                    FRA: { lat: 48.8566, lng: 2.3522 },
                    DEU: { lat: 52.5200, lng: 13.4050 },
                    GRC: { lat: 39.0742, lng: 21.8243 },
                    HUN: { lat: 47.1625, lng: 19.5033 },
                    IRL: { lat: 53.4129, lng: -8.2439 },
                    ITA: { lat: 41.9028, lng: 12.4964 },
                    LVA: { lat: 56.8796, lng: 24.6032 },
                    LTU: { lat: 55.1694, lng: 23.8813 },
                    LUX: { lat: 49.6116, lng: 6.1300 },
                    MLT: { lat: 35.9375, lng: 14.3754 },
                    NLD: { lat: 52.1326, lng: 5.2913 },
                    POL: { lat: 51.9194, lng: 19.1451 },
                    PRT: { lat: 39.3999, lng: -8.2245 },
                    ROU: { lat: 45.9432, lng: 24.9668 },
                    SVK: { lat: 48.6690, lng: 19.6990 },
                    SVN: { lat: 46.1512, lng: 14.9955 },
                    ESP: { lat: 40.4168, lng: -3.7038 },
                    SWE: { lat: 60.1282, lng: 18.6435 },
                    CHE: { lat: 46.8182, lng: 8.2275 },
                    TUR: { lat: 38.9637, lng: 35.2433 },
                    GBR: { lat: 51.5074, lng: -0.1278 },
                    
                    // APAC
                    AUS: { lat: -25.2744, lng: 133.7751 },
                    IND: { lat: 20.5937, lng: 78.9629 },
                    JPN: { lat: 36.2048, lng: 138.2529 },
                    MYS: { lat: 4.2105, lng: 101.9758 },
                    PHL: { lat: 12.8797, lng: 121.7740 },
                    SGP: { lat: 1.3521, lng: 103.8198 },
                    KOR: { lat: 37.5665, lng: 126.9780 },
                    CHN: { lat: 35.8617, lng: 104.1954 },
                    
                    // Middle East & Africa
                    EGY: { lat: 26.8206, lng: 30.8025 },
                    SAU: { lat: 23.8859, lng: 45.0792 },
                    ZAF: { lat: -30.5595, lng: 22.9375 },
                    ARE: { lat: 23.4241, lng: 53.8478 },
                  };
    
                  const coords = markerPositions[country.code];
                  if (!coords) return null;
    
                  const projected = projection([coords.lng, coords.lat]);
                  if (!projected) return null;
    
                  // Round to 2 decimals: the server and the browser round the last digits of this math differently,
                  // which React reports as a hydration mismatch.
                  const x = Math.round(projected[0] * 100) / 100;
                  const y = Math.round(projected[1] * 100) / 100;
    
                  return (
                    <g key={`marker-${country.code}`}>
                      <motion.circle
                        cx={x}
                        cy={y}
                        r={hoveredCountry === country.code ? 6 / zoom : 4 / zoom}
                        fill={themeColors.markerFill}
                        stroke="white"
                        strokeWidth={2 / zoom}
                        className="cursor-pointer"
                        data-country={country.code}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2 + index * 0.05 }}
                      />
                      <motion.circle
                        cx={x}
                        cy={y}
                        r={12 / zoom}
                        fill={themeColors.markerPulse}
                        stroke="none"
                        className="pointer-events-none"
                        animate={{
                          scale: [1, 1.5, 1],
                          opacity: [0.3, 0, 0.3],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: index * 0.2,
                        }}
                      />
                    </g>
                  );
                })}
              </g>
            </svg>
    
            {/* Tooltip */}
            {hoveredCountry && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.15 }}
                className={`pointer-events-none absolute bottom-4 right-4 max-w-[16rem] z-50 bg-slate-900/95 dark:bg-slate-900/95 soft-dark:bg-white/95 light:bg-white orange:bg-slate-900/95 water:bg-white/95 backdrop-blur-xl border border-cyan-500/30 dark:border-cyan-500/30 soft-dark:border-lime-600/30 light:border-cyan-500/30 orange:border-cyan-500/30 water:border-emerald-600/30 rounded-lg p-4 shadow-xl shadow-cyan-500/20 soft-dark:shadow-lime-500/20 water:shadow-emerald-500/20 leaf:bg-white/95 leaf:border-sky-600/30`}
              >
                {countryData
                  .filter((c) => c.code === hoveredCountry)
                  .map((country) => (
                    <div key={country.code}>
                      <h3 className="text-lg font-bold text-white dark:text-white soft-dark:text-gray-900 light:text-gray-900 orange:text-white water:text-[#101828] mb-1 leaf:text-[#101828]">{country.country}</h3>
                      <p className="text-xs text-cyan-400 dark:text-cyan-400 soft-dark:text-lime-700 light:text-cyan-600 orange:text-cyan-400 water:text-emerald-800 mb-3 leaf:text-sky-700">{country.region}</p>
                      <div className="space-y-1">
                        <p className="text-xs text-gray-400 dark:text-gray-400 soft-dark:text-gray-700 light:text-gray-700 orange:text-gray-400 water:text-[#101828] font-semibold mb-2 leaf:text-[#101828]">Available Marketplaces:</p>
                        {country.marketplaces.map((marketplace) => (
                          <div
                            key={marketplace}
                            className="flex items-center gap-2 text-sm text-gray-300 dark:text-gray-300 soft-dark:text-gray-800 light:text-gray-800 orange:text-gray-300 water:text-[#101828] leaf:text-[#101828]"
                          >
                            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 dark:bg-cyan-400 soft-dark:bg-lime-600 light:bg-cyan-600 orange:bg-cyan-400 water:bg-emerald-600 leaf:bg-sky-600" />
                            {marketplace}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
              </motion.div>
            )}
    
            {/* Zoom Controls */}
            <div className="absolute top-4 right-4 z-50 flex flex-col gap-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleZoomIn}
                className="bg-slate-900/95 dark:bg-slate-900/95 soft-dark:bg-white/95 light:bg-white orange:bg-white/95 water:bg-white/95 backdrop-blur-xl border border-cyan-500/30 dark:border-cyan-500/30 soft-dark:border-lime-600/30 light:border-cyan-500/30 orange:border-orange-600/30 water:border-emerald-600/30 rounded-lg p-2 hover:bg-cyan-500/10 soft-dark:hover:bg-lime-600/10 orange:hover:bg-orange-600/10 water:hover:bg-emerald-600/10 transition-colors leaf:bg-white/95 leaf:border-sky-600/30 leaf:hover:bg-sky-600/10"
                title="Zoom In"
              >
                <ZoomIn className="w-5 h-5 text-cyan-400 dark:text-cyan-400 soft-dark:text-lime-700 light:text-cyan-600 orange:text-orange-700 water:text-emerald-800 leaf:text-sky-700" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleZoomOut}
                className="bg-slate-900/95 dark:bg-slate-900/95 soft-dark:bg-white/95 light:bg-white orange:bg-white/95 water:bg-white/95 backdrop-blur-xl border border-cyan-500/30 dark:border-cyan-500/30 soft-dark:border-lime-600/30 light:border-cyan-500/30 orange:border-orange-600/30 water:border-emerald-600/30 rounded-lg p-2 hover:bg-cyan-500/10 soft-dark:hover:bg-lime-600/10 orange:hover:bg-orange-600/10 water:hover:bg-emerald-600/10 transition-colors leaf:bg-white/95 leaf:border-sky-600/30 leaf:hover:bg-sky-600/10"
                title="Zoom Out"
              >
                <ZoomOut className="w-5 h-5 text-cyan-400 dark:text-cyan-400 soft-dark:text-lime-700 light:text-cyan-600 orange:text-orange-700 water:text-emerald-800 leaf:text-sky-700" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleReset}
                className="bg-slate-900/95 dark:bg-slate-900/95 soft-dark:bg-white/95 light:bg-white orange:bg-white/95 water:bg-white/95 backdrop-blur-xl border border-cyan-500/30 dark:border-cyan-500/30 soft-dark:border-lime-600/30 light:border-cyan-500/30 orange:border-orange-600/30 water:border-emerald-600/30 rounded-lg p-2 hover:bg-cyan-500/10 soft-dark:hover:bg-lime-600/10 orange:hover:bg-orange-600/10 water:hover:bg-emerald-600/10 transition-colors leaf:bg-white/95 leaf:border-sky-600/30 leaf:hover:bg-sky-600/10"
                title="Reset view"
                aria-label="Reset view"
              >
                <RotateCcw className="w-5 h-5 text-cyan-400 dark:text-cyan-400 soft-dark:text-lime-700 light:text-cyan-600 orange:text-orange-700 water:text-emerald-800 leaf:text-sky-700" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setExpanded(true)}
                className="bg-slate-900/95 dark:bg-slate-900/95 soft-dark:bg-white/95 light:bg-white orange:bg-white/95 water:bg-white/95 backdrop-blur-xl border border-cyan-500/30 dark:border-cyan-500/30 soft-dark:border-lime-600/30 light:border-cyan-500/30 orange:border-orange-600/30 water:border-emerald-600/30 rounded-lg p-2 hover:bg-cyan-500/10 soft-dark:hover:bg-lime-600/10 orange:hover:bg-orange-600/10 water:hover:bg-emerald-600/10 transition-colors leaf:bg-white/95 leaf:border-sky-600/30 leaf:hover:bg-sky-600/10"
                title="Open a bigger map"
                aria-label="Open a bigger map"
                hidden={expanded}
              >
                <Maximize2 className="w-5 h-5 text-cyan-400 dark:text-cyan-400 soft-dark:text-lime-700 light:text-cyan-600 orange:text-orange-700 water:text-emerald-800 leaf:text-sky-700" />
              </motion.button>
            </div>
          </div>
        );
        if (!expanded) return mapBox;
        return createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm sm:p-8"
            onMouseDown={(event) => { if (event.target === event.currentTarget) setExpanded(false); }}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="map-dialog-title"
              className="flex h-[min(88vh,860px)] w-full max-w-7xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#06111c] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3">
                <div>
                  <h3 id="map-dialog-title" className="text-base font-semibold text-white">Where Epic sells</h3>
                  <p className="text-xs text-gray-400">Scroll to zoom, drag to move, hover a country for its marketplaces.</p>
                </div>
                <button
                  type="button"
                  autoFocus
                  onClick={() => setExpanded(false)}
                  aria-label="Close map"
                  className="rounded-lg border border-white/15 p-2 text-gray-300 transition-colors hover:border-[var(--pop)] hover:text-[var(--pop)]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {mapBox}
            </div>
          </div>,
          document.body,
        );
      })()}

      {/* Legend */}
      <div className="mt-6 flex items-center justify-center gap-8 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full bg-cyan-500/40 dark:bg-cyan-500/40 soft-dark:bg-lime-700/60 light:bg-cyan-500/40 orange:bg-orange-600/40 water:bg-emerald-500/60 border border-cyan-500 dark:border-cyan-500 soft-dark:border-lime-800 light:border-cyan-500 orange:border-orange-600 water:border-emerald-600 leaf:bg-sky-500/60 leaf:border-sky-600" />
          <span className="text-gray-400 dark:text-gray-400 soft-dark:text-gray-900 light:text-gray-700 orange:text-[#101828] water:text-[#101828] leaf:text-[#101828]">Active Markets</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400 dark:bg-cyan-400 soft-dark:bg-lime-900 light:bg-cyan-600 orange:bg-orange-600 water:bg-emerald-600 leaf:bg-sky-600" />
          <span className="text-gray-400 dark:text-gray-400 soft-dark:text-gray-900 light:text-gray-700 orange:text-[#101828] water:text-[#101828] leaf:text-[#101828]">Market Locations</span>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-8 grid grid-cols-3 gap-4">
        <div className="rounded-xl p-4 text-center border shadow-sm bg-white/5 border-white/10 dark:bg-white/5 dark:border-white/10 soft-dark:bg-white/80 soft-dark:border-gray-200 light:bg-white light:border-gray-200 orange:bg-white/80 orange:border-orange-200 water:bg-white/75 water:border-emerald-200 leaf:bg-white/75 leaf:border-sky-200">
          <div className="text-3xl font-bold text-cyan-400 dark:text-cyan-400 soft-dark:text-lime-700 light:text-cyan-600 orange:text-orange-700 water:text-emerald-800 leaf:text-sky-700">{countryData.length}</div>
          <div className="text-sm text-gray-400 dark:text-gray-400 soft-dark:text-gray-700 light:text-gray-700 orange:text-[#101828] water:text-[#101828] mt-1 leaf:text-[#101828]">Countries</div>
        </div>
        <div className="rounded-xl p-4 text-center border shadow-sm bg-white/5 border-white/10 dark:bg-white/5 dark:border-white/10 soft-dark:bg-white/80 soft-dark:border-gray-200 light:bg-white light:border-gray-200 orange:bg-white/80 orange:border-orange-200 water:bg-white/75 water:border-emerald-200 leaf:bg-white/75 leaf:border-sky-200">
          <div className="text-3xl font-bold text-cyan-400 dark:text-cyan-400 soft-dark:text-lime-700 light:text-cyan-600 orange:text-orange-700 water:text-emerald-800 leaf:text-sky-700">
            {new Set(countryData.flatMap((c) => c.marketplaces)).size}
          </div>
          <div className="text-sm text-gray-400 dark:text-gray-400 soft-dark:text-gray-700 light:text-gray-700 orange:text-[#101828] water:text-[#101828] mt-1 leaf:text-[#101828]">Marketplaces</div>
        </div>
        <div className="rounded-xl p-4 text-center border shadow-sm bg-white/5 border-white/10 dark:bg-white/5 dark:border-white/10 soft-dark:bg-white/80 soft-dark:border-gray-200 light:bg-white light:border-gray-200 orange:bg-white/80 orange:border-orange-200 water:bg-white/75 water:border-emerald-200 leaf:bg-white/75 leaf:border-sky-200">
          <div className="text-3xl font-bold text-cyan-400 dark:text-cyan-400 soft-dark:text-lime-700 light:text-cyan-600 orange:text-orange-700 water:text-emerald-800 leaf:text-sky-700">{new Set(countryData.map((c) => c.region)).size}</div>
          <div className="text-sm text-gray-400 dark:text-gray-400 soft-dark:text-gray-700 light:text-gray-700 orange:text-[#101828] water:text-[#101828] mt-1 leaf:text-[#101828]">Regions</div>
        </div>
      </div>

      {/* The same markets as plain text in the page HTML for search/AI crawlers; folded shut so the page stays clean.
          The list layout lives in about/MarketList.tsx. */}
      <details className="mt-8 group">
        <summary className={`inline-flex cursor-pointer list-none items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium hover:border-[var(--pop)] [&::-webkit-details-marker]:hidden ${RULE} ${HEAD}`}>
          <span className="group-open:hidden">See all {countryData.length} countries and marketplaces</span>
          <span className="hidden group-open:inline">Hide the list</span>
          <span aria-hidden="true" className="text-base leading-none transition-transform group-open:rotate-45">+</span>
        </summary>
        <MarketList data={countryData} />
      </details>
    </div>
  );
}
