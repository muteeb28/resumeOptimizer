// Page Break Optimization Utility
// Measures content and applies intelligent page break classes before PDF generation

export interface PageBreakOptions {
  pageHeight?: number; // in pixels, default 1056 (11 inches at 96 DPI)
  marginTop?: number;  // in pixels, default 48 (0.5 inches)
  marginBottom?: number; // in pixels, default 48 (0.5 inches)
  minSectionHeight?: number; // minimum height to avoid breaking, default 96 (1 inch)
  debug?: boolean;
}

export class PageBreakOptimizer {
  private options: Required<PageBreakOptions>;
  
  constructor(options: PageBreakOptions = {}) {
    this.options = {
      pageHeight: options.pageHeight || 1056, // 11 inches at 96 DPI
      marginTop: options.marginTop || 48,     // 0.5 inches at 96 DPI
      marginBottom: options.marginBottom || 48, // 0.5 inches at 96 DPI
      minSectionHeight: options.minSectionHeight || 96, // 1 inch at 96 DPI
      debug: options.debug || false
    };
  }

  /**
   * Main optimization function
   * Measures content and applies smart page break classes
   */
  public optimizePageBreaks(containerId: string): void {
    const container = document.getElementById(containerId);
    if (!container) {
      console.warn(`PageBreakOptimizer: Container ${containerId} not found`);
      return;
    }

    if (this.options.debug) {
      console.log('🧠 Starting page break optimization...');
    }

    // Step 1: Measure all sections
    const sections = this.findOptimizableSections(container);
    const measurements = this.measureSections(sections);

    // Step 2: Calculate optimal page breaks
    const pageBreaks = this.calculatePageBreaks(measurements);

    // Step 3: Apply page break classes
    this.applyPageBreakClasses(sections, pageBreaks);

    // Step 4: Handle special cases
    this.handleSpecialCases(container);

    if (this.options.debug) {
      console.log(`✅ Optimized ${sections.length} sections across ${pageBreaks.length} pages`);
    }
  }

  /**
   * Find all sections that can be optimized for page breaks
   */
  private findOptimizableSections(container: HTMLElement): HTMLElement[] {
    const selectors = [
      '.resume-section',
      '.experience-item', 
      '.education-item',
      '.project-item',
      '.skills-section',
      '.professional-summary',
      '.contact-info',
      'section',
      '[class*="section"]'
    ];

    const sections: HTMLElement[] = [];
    
    selectors.forEach(selector => {
      const elements = container.querySelectorAll(selector) as NodeListOf<HTMLElement>;
      elements.forEach(el => {
        if (!sections.includes(el)) {
          sections.push(el);
        }
      });
    });

    // Sort by DOM order
    return sections.sort((a, b) => {
      const position = a.compareDocumentPosition(b);
      return position & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });
  }

  /**
   * Measure the height of each section including margins
   */
  private measureSections(sections: HTMLElement[]): SectionMeasurement[] {
    return sections.map((section, index) => {
      const rect = section.getBoundingClientRect();
      const computedStyle = window.getComputedStyle(section);
      
      const marginTop = parseFloat(computedStyle.marginTop) || 0;
      const marginBottom = parseFloat(computedStyle.marginBottom) || 0;
      const paddingTop = parseFloat(computedStyle.paddingTop) || 0;
      const paddingBottom = parseFloat(computedStyle.paddingBottom) || 0;
      
      const totalHeight = rect.height + marginTop + marginBottom;
      
      return {
        element: section,
        index,
        height: rect.height,
        marginTop,
        marginBottom,
        paddingTop,
        paddingBottom,
        totalHeight,
        canBreak: this.canSectionBreak(section),
        isHeader: this.isHeaderSection(section),
        priority: this.getSectionPriority(section)
      };
    });
  }

  /**
   * Calculate optimal page break positions
   */
  private calculatePageBreaks(measurements: SectionMeasurement[]): PageBreakPlan[] {
    const usableHeight = this.options.pageHeight - this.options.marginTop - this.options.marginBottom;
    const pages: PageBreakPlan[] = [];
    let currentPage: PageBreakPlan = { pageNumber: 1, sections: [], totalHeight: 0 };

    measurements.forEach((measurement, index) => {
      const wouldFitOnCurrentPage = currentPage.totalHeight + measurement.totalHeight <= usableHeight;
      const isFirstSection = currentPage.sections.length === 0;

      if (wouldFitOnCurrentPage || isFirstSection) {
        // Add to current page
        currentPage.sections.push(measurement);
        currentPage.totalHeight += measurement.totalHeight;
      } else {
        // Start new page
        pages.push(currentPage);
        currentPage = {
          pageNumber: pages.length + 1,
          sections: [measurement],
          totalHeight: measurement.totalHeight
        };
      }

      // Handle sections that are too tall for a single page
      if (measurement.totalHeight > usableHeight && measurement.canBreak) {
        measurement.forceBreak = true;
        if (this.options.debug) {
          console.log(`📏 Section ${index} is too tall (${Math.round(measurement.totalHeight)}px), allowing internal breaks`);
        }
      }
    });

    if (currentPage.sections.length > 0) {
      pages.push(currentPage);
    }

    return pages;
  }

  /**
   * Apply calculated page break classes to elements
   */
  private applyPageBreakClasses(sections: HTMLElement[], pageBreaks: PageBreakPlan[]): void {
    // First, remove any existing page break classes
    sections.forEach(section => {
      section.classList.remove('page-break-before', 'page-break-after', 'allow-page-break', 'no-page-break');
      section.style.pageBreakBefore = '';
      section.style.breakBefore = '';
      section.style.pageBreakAfter = '';
      section.style.breakAfter = '';
      section.style.pageBreakInside = '';
      section.style.breakInside = '';
    });

    // Apply new page break rules
    pageBreaks.forEach((page, pageIndex) => {
      page.sections.forEach((measurement, sectionIndex) => {
        const section = measurement.element;

        if (pageIndex > 0 && sectionIndex === 0) {
          // First section of a new page (except first page)
          section.classList.add('page-break-before');
          section.style.pageBreakBefore = 'always';
          section.style.breakBefore = 'page';
        }

        if (measurement.forceBreak) {
          // Allow breaking inside this section
          section.classList.add('allow-page-break');
          section.style.pageBreakInside = 'auto';
          section.style.breakInside = 'auto';
          
          // Allow breaking in sub-elements
          const breakableChildren = section.querySelectorAll('.job-description, .project-description, ul, ol, p');
          breakableChildren.forEach(child => {
            (child as HTMLElement).style.pageBreakInside = 'auto';
            (child as HTMLElement).style.breakInside = 'auto';
          });
        } else {
          // Keep this section together
          section.classList.add('no-page-break');
          section.style.pageBreakInside = 'avoid';
          section.style.breakInside = 'avoid';
        }

        if (measurement.isHeader) {
          // Headers should never be separated from following content
          section.style.pageBreakAfter = 'avoid';
          section.style.breakAfter = 'avoid';
        }
      });
    });

    if (this.options.debug) {
      this.debugPageBreaks(pageBreaks);
    }
  }

  /**
   * Handle special cases that need custom page break logic
   */
  private handleSpecialCases(container: HTMLElement): void {
    // Handle headers - never separate from content
    const headers = container.querySelectorAll('h1, h2, h3, h4, h5, h6') as NodeListOf<HTMLElement>;
    headers.forEach(header => {
      header.style.pageBreakAfter = 'avoid';
      header.style.breakAfter = 'avoid';
      header.style.pageBreakInside = 'avoid';
      header.style.breakInside = 'avoid';
    });

    // Handle lists - keep items together when possible
    const listItems = container.querySelectorAll('li') as NodeListOf<HTMLElement>;
    listItems.forEach(item => {
      const height = item.getBoundingClientRect().height;
      if (height < this.options.minSectionHeight) {
        item.style.pageBreakInside = 'avoid';
        item.style.breakInside = 'avoid';
      }
    });

    // Handle contact information - should always stay together
    const contactInfo = container.querySelectorAll('.contact-info, .contact-section') as NodeListOf<HTMLElement>;
    contactInfo.forEach(contact => {
      contact.style.pageBreakInside = 'avoid';
      contact.style.breakInside = 'avoid';
    });

    // Handle professional summary - should stay together
    const summary = container.querySelectorAll('.professional-summary, .summary-section') as NodeListOf<HTMLElement>;
    summary.forEach(sum => {
      sum.style.pageBreakInside = 'avoid';
      sum.style.breakInside = 'avoid';
    });
  }

  /**
   * Check if a section can be broken internally
   */
  private canSectionBreak(section: HTMLElement): boolean {
    const nonBreakableClasses = ['contact-info', 'professional-summary', 'skills-section'];
    return !nonBreakableClasses.some(cls => section.classList.contains(cls));
  }

  /**
   * Check if a section is a header section
   */
  private isHeaderSection(section: HTMLElement): boolean {
    const headerClasses = ['resume-header', 'contact-section', 'name-section'];
    return headerClasses.some(cls => section.classList.contains(cls)) || 
           ['H1', 'H2', 'H3', 'H4', 'H5', 'H6'].includes(section.tagName);
  }

  /**
   * Get section priority for break planning
   */
  private getSectionPriority(section: HTMLElement): number {
    if (section.classList.contains('contact-info')) return 1;
    if (section.classList.contains('professional-summary')) return 2;
    if (section.classList.contains('experience-section')) return 3;
    if (section.classList.contains('education-section')) return 4;
    if (section.classList.contains('skills-section')) return 5;
    return 10; // Default priority
  }

  /**
   * Debug function to visualize page breaks
   */
  private debugPageBreaks(pageBreaks: PageBreakPlan[]): void {
    console.log('📄 Page Break Plan:');
    pageBreaks.forEach((page, index) => {
      console.log(`  Page ${page.pageNumber} (${Math.round(page.totalHeight)}px):`);
      page.sections.forEach(section => {
        const className = section.element.className || 'no-class';
        console.log(`    - ${section.element.tagName}.${className} (${Math.round(section.totalHeight)}px)`);
      });
    });
  }

  /**
   * Add visual debug markers to the page (for development)
   */
  public addDebugMarkers(containerId: string): void {
    const container = document.getElementById(containerId);
    if (!container || !this.options.debug) return;

    const pageBreakElements = container.querySelectorAll('.page-break-before');
    pageBreakElements.forEach((element, index) => {
      const marker = document.createElement('div');
      marker.className = 'debug-page-break';
      marker.textContent = `--- PAGE ${index + 2} STARTS HERE ---`;
      marker.style.cssText = `
        background: #ff0000;
        color: white;
        text-align: center;
        padding: 5px;
        margin: 10px 0;
        font-family: monospace;
        font-size: 12px;
        border: 2px dashed #ff0000;
      `;
      element.parentNode?.insertBefore(marker, element);
    });
  }

  /**
   * Remove debug markers
   */
  public removeDebugMarkers(): void {
    const markers = document.querySelectorAll('.debug-page-break');
    markers.forEach(marker => marker.remove());
  }
}

// Type definitions
interface SectionMeasurement {
  element: HTMLElement;
  index: number;
  height: number;
  marginTop: number;
  marginBottom: number;
  paddingTop: number;
  paddingBottom: number;
  totalHeight: number;
  canBreak: boolean;
  isHeader: boolean;
  priority: number;
  forceBreak?: boolean;
}

interface PageBreakPlan {
  pageNumber: number;
  sections: SectionMeasurement[];
  totalHeight: number;
}

// Export utility function for easy use
export function optimizeResumePageBreaks(containerId: string, options?: PageBreakOptions): void {
  const optimizer = new PageBreakOptimizer(options);
  optimizer.optimizePageBreaks(containerId);
  
  if (options?.debug) {
    optimizer.addDebugMarkers(containerId);
  }
}

export default PageBreakOptimizer;
