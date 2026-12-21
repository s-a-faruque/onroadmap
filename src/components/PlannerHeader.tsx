import { ChangeEvent, RefObject } from 'react';
import { ChevronDown, Download, FileDown, Moon, PanelsTopLeft, Plus, Printer, Sun, Undo2, Upload } from 'lucide-react';
import { appConfig } from '../appConfig';
import { AuthControls } from './AuthControls';
import { CloudPlansControls } from './CloudPlansControls';
import type { RoadmapState, SnapMode, TimelineDesign, TimelineView } from '../types';

interface PlannerHeaderProps {
  roadmap: RoadmapState;
  timelineRangeSelection: { start: { year: number; monthIndex: number }; end: { year: number; monthIndex: number } };
  timelineView: TimelineView;
  activeSnapMode: SnapMode;
  pdfPagesWide: number;
  fileInputRef: RefObject<HTMLInputElement | null>;
  getMonthInputValue: (month: { year: number; monthIndex: number }) => string;
  selectedThemeId: string;
  onToggleTheme: () => void;
  timelineDesign: TimelineDesign;
  onToggleTimelineDesign: () => void;
  printFriendly: boolean;
  onTitleChange: (title: string) => void;
  onSubtitleChange: (subtitle: string) => void;
  onTimelineStartChange: (value: string) => void;
  onTimelineEndChange: (value: string) => void;
  onViewChange: (view: TimelineView) => void;
  onSnapModeChange: (snapMode: SnapMode) => void;
  onPdfPagesWideChange: (pagesWide: number) => void;
  onTogglePrintFriendly: () => void;
  onUndo: () => void;
  canUndo: boolean;
  onAddTask: () => void;
  onAddLane: () => void;
  onExport: () => void;
  onExportPdf: () => void;
  onImport: (event: ChangeEvent<HTMLInputElement>) => void;
  onCloudLoad: (roadmap: RoadmapState) => void;
  onNewRoadmap: () => void;
  planContextVersion: number;
}

export function PlannerHeader({
  roadmap,
  timelineRangeSelection,
  timelineView,
  activeSnapMode,
  pdfPagesWide,
  fileInputRef,
  getMonthInputValue,
  selectedThemeId,
  onToggleTheme,
  timelineDesign,
  onToggleTimelineDesign,
  printFriendly,
  onTitleChange,
  onSubtitleChange,
  onTimelineStartChange,
  onTimelineEndChange,
  onViewChange,
  onSnapModeChange,
  onPdfPagesWideChange,
  onTogglePrintFriendly,
  onUndo,
  canUndo,
  onAddTask,
  onAddLane,
  onExport,
  onExportPdf,
  onImport,
  onCloudLoad,
  onNewRoadmap,
  planContextVersion,
}: PlannerHeaderProps) {
  const enabledSnapModes = appConfig.controls.snapModes;
  return (
    <>
      <nav className="planner-nav" aria-label="Planner navigation">
        {appConfig.branding.enabled && <div className="brand-lockup">
          <img className="brand-logo" src={appConfig.branding.logo} alt={`${appConfig.branding.name} logo`} />
          <span>{appConfig.branding.name}</span>
        </div>}
        <div className="planner-nav-links">
          <button 
            className="planner-nav-action" 
            type="button" 
            onClick={() => window.location.hash = ''}
          >
            Overview
          </button>
          
          <a className="planner-nav-action" href="/templates">
            Templates
          </a>
          <CloudPlansControls roadmap={roadmap} onLoad={onCloudLoad} planContextVersion={planContextVersion} />
          
          <AuthControls variant="planner" />
          <button 
            className="planner-nav-action" 
            type="button" 
            onClick={() => {
              if (window.Tally) {
                window.Tally.openPopup('KYjMLX');
              }
            }}
          >
            Feedback
          </button>
          <button
            type="button"
            className="icon-button planner-theme-toggle"
            onClick={onToggleTheme}
            title={`Switch to ${selectedThemeId === 'midnight' ? 'Cool light' : 'Midnight'} theme`}
            aria-label={`Switch to ${selectedThemeId === 'midnight' ? 'Cool light' : 'Midnight'} theme`}
          >
            {selectedThemeId === 'midnight' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            className="icon-button planner-design-toggle"
            onClick={onToggleTimelineDesign}
            title={`Switch to ${timelineDesign === 'classic' ? 'Flow' : 'Classic'} timeline design`}
            aria-label={`Switch to ${timelineDesign === 'classic' ? 'Flow' : 'Classic'} timeline design`}
            aria-pressed={timelineDesign === 'flow'}
          >
            <PanelsTopLeft size={18} />
          </button>
        </div>
      </nav>
      <section className="topbar" aria-label="Roadmap controls">
        <div>
          <p className="eyebrow">
            <input className="roadmap-subtitle" value={roadmap.subtitle} onChange={(event) => onSubtitleChange(event.target.value)} aria-label="Roadmap subtitle" />
          </p>
          <h1>
            <input className="roadmap-title" value={roadmap.title} onChange={(event) => onTitleChange(event.target.value)} aria-label="Roadmap title" />
          </h1>
        </div>

        <div className="controls">
          
          <div className="timeline-range-picker" aria-label="Timeline range">
            <label className="year-field">
              <span>From</span>
              <input type="month" value={getMonthInputValue(timelineRangeSelection.start)} onChange={(event) => onTimelineStartChange(event.target.value)} />
            </label>
            <label className="year-field">
              <span>To</span>
              <input type="month" value={getMonthInputValue(timelineRangeSelection.end)} onChange={(event) => onTimelineEndChange(event.target.value)} />
            </label>
          </div>

          <div className="segmented" aria-label="Timeline view">
            {(['month', 'week', 'day'] as TimelineView[]).map((view) => (
              <button key={view} className={timelineView === view ? 'active' : ''} type="button" onClick={() => onViewChange(view)}>
                {view}
              </button>
            ))}
          </div>

          <button type="button" className="icon-button" onClick={onUndo} disabled={!canUndo} title="Undo" aria-label="Undo"><Undo2 size={18} /></button>
          <div className="roadmap-create-actions" aria-label="Roadmap creation actions">
            <button className="planner-nav-action" type="button" onClick={onNewRoadmap}>
              + Start from scratch
            </button>
            {!printFriendly && <button type="button" className="icon-button add-lane-button" onClick={onAddLane} title="Add swimlane" aria-label="Add swimlane"><Plus size={18} /><span>Add swimlane</span></button>}
            {!printFriendly && <button type="button" className="primary-add-task-button" onClick={onAddTask} title="Add task"><Plus size={18} /><span>Add task</span></button>}
          </div>
          <details className="export-menu">
            <summary className="export-menu-trigger" aria-label="Export and print options">
              <Printer size={16} />
              <span>Export / Print</span>
              <ChevronDown size={15} />
            </summary>
            <div className="export-menu-content">
              <label className="setting-toggle export-menu-row" title="Remove editing controls from the timeline for printing">
                <input type="checkbox" checked={printFriendly} onChange={onTogglePrintFriendly} />
                <span><Printer size={15} /> Print preview</span>
              </label>
              {enabledSnapModes.length > 0 && (
                <label className="export-menu-row export-menu-select">
                  <span>Snap tasks</span>
                  <select className="snap-mode-select" value={activeSnapMode} onChange={(event) => onSnapModeChange(event.target.value as SnapMode)}>
                    {enabledSnapModes.map((snapOption) => <option key={snapOption.value} value={snapOption.value}>{snapOption.label}</option>)}
                  </select>
                </label>
              )}
              {appConfig.controls.enableJsonImport && (
                <>
                  <button type="button" className="export-menu-action" onClick={() => fileInputRef.current?.click()}><Upload size={16} /><span>Import JSON</span></button>
                  <input ref={fileInputRef} className="hidden-input" type="file" accept="application/json" onChange={onImport} />
                </>
              )}
              {appConfig.controls.enableJsonExport && <button type="button" className="export-menu-action" onClick={onExport}><Download size={16} /><span>Export JSON</span></button>}
              {appConfig.controls.enablePdfDownload && (
                <>
                  <label className="export-menu-row export-menu-select">
                    <span>PDF pages wide</span>
                    <select aria-label="PDF pages wide" value={pdfPagesWide} onChange={(event) => onPdfPagesWideChange(Number(event.target.value))}>
                      {[1, 2, 3, 4].map((pagesWide) => <option key={pagesWide} value={pagesWide}>{pagesWide} page{pagesWide === 1 ? '' : 's'} wide</option>)}
                    </select>
                  </label>
                  <button type="button" className="export-menu-action" onClick={onExportPdf}><FileDown size={16} /><span>Download PDF</span></button>
                </>
              )}
            </div>
          </details>
        </div>
      </section>
    </>
  );
}