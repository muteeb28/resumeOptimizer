import html2pdf from 'html2pdf.js';

// PDF Generation Configuration
export interface PDFOptions {
  fileName?: string;
  margin?: number | [number, number, number, number];
  format?: 'letter' | 'a4' | 'legal';
  orientation?: 'portrait' | 'landscape';
  quality?: number;
  scale?: number;
  debug?: boolean;
}

// Debug logging utility
class PDFDebugger {
  private static logs: string[] = [];
  private static isEnabled = true;

  static log(message: string, data?: any) {
    if (!this.isEnabled) return;
    
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] ${message}`;
    
    console.log(`🔧 ${logMessage}`, data || '');
    this.logs.push(logMessage);
    
    if (data) {
      console.log('📊 Data:', data);
    }
  }

  static error(message: string, error?: any) {
    const timestamp = new Date().toISOString();
    const errorMessage = `[${timestamp}] ERROR: ${message}`;
    
    console.error(`❌ ${errorMessage}`, error || '');
    this.logs.push(errorMessage);
    
    if (error) {
      console.error('💥 Error Details:', error);
    }
  }

  static getLogs(): string[] {
    return [...this.logs];
  }

  static clearLogs(): void {
    this.logs = [];
  }

  static setEnabled(enabled: boolean): void {
    this.isEnabled = enabled;
  }
}

// Element validation and optimization
class ElementOptimizer {
  static validateElement(element: HTMLElement): { valid: boolean; issues: string[] } {
    const issues: string[] = [];
    
    // Check if element exists
    if (!element) {
      issues.push('Element not found');
      return { valid: false, issues };
    }

    // Check dimensions
    const rect = element.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      issues.push(`Invalid dimensions: ${rect.width}x${rect.height}`);
    }

    // Check visibility
    const computedStyle = window.getComputedStyle(element);
    if (computedStyle.display === 'none') {
      issues.push('Element has display: none');
    }
    if (computedStyle.visibility === 'hidden') {
      issues.push('Element has visibility: hidden');
    }
    if (parseFloat(computedStyle.opacity) === 0) {
      issues.push('Element has opacity: 0');
    }

    // Check for content
    const hasTextContent = element.textContent && element.textContent.trim().length > 0;
    const hasChildren = element.children && element.children.length > 0;
    if (!hasTextContent && !hasChildren) {
      issues.push('Element appears to be empty');
    }

    PDFDebugger.log('Element validation', {
      valid: issues.length === 0,
      dimensions: { width: rect.width, height: rect.height },
      hasContent: hasTextContent || hasChildren,
      textLength: element.textContent?.length || 0,
      childrenCount: element.children?.length || 0,
      issues
    });

    return { valid: issues.length === 0, issues };
  }

  static optimizeForPDF(element: HTMLElement): () => void {
    PDFDebugger.log('Starting PDF optimization');
    
    const originalStyles = new Map<Element, { cssText: string; className: string }>();
    
    // Store original styles for restoration
    const storeOriginalStyle = (el: Element) => {
      originalStyles.set(el, {
        cssText: (el as HTMLElement).style.cssText,
        className: el.className
      });
    };

    // Apply optimizations to the main element
    storeOriginalStyle(element);
    
    // Ensure element is visible and properly positioned
    const elementStyle = element.style;
    elementStyle.position = 'static';
    elementStyle.display = 'block';
    elementStyle.visibility = 'visible';
    elementStyle.opacity = '1';
    elementStyle.transform = 'none';
    elementStyle.zIndex = 'auto';

    // Apply PDF-specific class if not already present
    if (!element.classList.contains('pdf-resume-container')) {
      element.classList.add('pdf-resume-container');
    }

    // Optimize all child elements
    const allElements = element.querySelectorAll('*');
    allElements.forEach(el => {
      storeOriginalStyle(el);
      const htmlEl = el as HTMLElement;
      
      // Remove problematic styles
      htmlEl.style.transform = 'none';
      htmlEl.style.transition = 'none';
      htmlEl.style.animation = 'none';
      htmlEl.style.filter = 'none';
      htmlEl.style.boxShadow = 'none';
      htmlEl.style.textShadow = 'none';
    });

    // Fix parent containers
    let parent = element.parentElement;
    const parentElements: HTMLElement[] = [];
    while (parent && parent !== document.body) {
      parentElements.push(parent);
      storeOriginalStyle(parent);
      parent.style.width = 'auto';
      parent.style.maxWidth = 'none';
      parent.style.overflow = 'visible';
      parent = parent.parentElement;
    }

    PDFDebugger.log('PDF optimization completed', {
      elementsOptimized: allElements.length + 1,
      parentElementsFixed: parentElements.length,
      finalDimensions: {
        width: element.offsetWidth,
        height: element.offsetHeight,
        scrollWidth: element.scrollWidth,
        scrollHeight: element.scrollHeight
      }
    });

    // Return restoration function
    return () => {
      PDFDebugger.log('Restoring original styles');
      originalStyles.forEach((originalStyle, el) => {
        const htmlEl = el as HTMLElement;
        htmlEl.style.cssText = originalStyle.cssText;
        htmlEl.className = originalStyle.className;
      });
    };
  }
}

// Font loading utility
class FontManager {
  static async ensureFontsLoaded(): Promise<void> {
    PDFDebugger.log('Ensuring fonts are loaded');
    
    try {
      await document.fonts.ready;
      PDFDebugger.log('Fonts loaded successfully');
    } catch (error) {
      PDFDebugger.error('Font loading failed', error);
    }
  }

  static async loadWebFonts(): Promise<void> {
    PDFDebugger.log('Loading web fonts');
    
    // Load common web fonts that work well in PDFs
    const fontPromises = [
      new FontFace('System Font', 'local("Arial"), local("Helvetica"), local("sans-serif")').load(),
    ];

    try {
      const fonts = await Promise.allSettled(fontPromises);
      fonts.forEach((result, index) => {
        if (result.status === 'fulfilled') {
          document.fonts.add(result.value);
          PDFDebugger.log(`Web font ${index + 1} loaded successfully`);
        } else {
          PDFDebugger.error(`Web font ${index + 1} failed to load`, result.reason);
        }
      });
    } catch (error) {
      PDFDebugger.error('Web font loading failed', error);
    }
  }
}

// Main PDF generator class
export class EnhancedPDFGenerator {
  private static defaultOptions: PDFOptions = {
    fileName: 'resume.pdf',
    margin: [0.5, 0.5, 0.5, 0.5],
    format: 'letter',
    orientation: 'portrait',
    quality: 0.95,
    scale: 2.0,
    debug: true
  };

  static async generatePDF(
    elementId: string, 
    options: Partial<PDFOptions> = {}
  ): Promise<void> {
    const finalOptions = { ...this.defaultOptions, ...options };
    
    if (finalOptions.debug) {
      PDFDebugger.setEnabled(true);
      PDFDebugger.clearLogs();
    }

    PDFDebugger.log('Starting PDF generation', { elementId, options: finalOptions });

    try {
      // Step 1: Find and validate the element
      const element = document.getElementById(elementId) as HTMLElement;
      if (!element) {
        throw new Error(`Element with id '${elementId}' not found`);
      }

      const validation = ElementOptimizer.validateElement(element);
      if (!validation.valid) {
        throw new Error(`Element validation failed: ${validation.issues.join(', ')}`);
      }

      // Step 2: Prepare fonts
      await FontManager.ensureFontsLoaded();
      await FontManager.loadWebFonts();

      // Step 3: Optimize element for PDF
      const restoreStyles = ElementOptimizer.optimizeForPDF(element);

      // Step 4: Wait for layout to settle
      await new Promise(resolve => setTimeout(resolve, 500));

      // Step 5: Generate PDF with optimized settings
      const pdfOptions = this.createHTML2PDFOptions(finalOptions);
      
      PDFDebugger.log('Generating PDF with html2pdf', pdfOptions);

      const pdf = await html2pdf()
        .set(pdfOptions)
        .from(element)
        .toPdf()
        .get('pdf');

      // Step 6: Save the PDF
      const fileName = finalOptions.fileName || `resume-${Date.now()}.pdf`;
      pdf.save(fileName);

      // Step 7: Restore original styles
      restoreStyles();

      PDFDebugger.log('PDF generation completed successfully', { fileName });

    } catch (error) {
      PDFDebugger.error('PDF generation failed', error);
      throw error;
    }
  }

  static async previewPDF(
    elementId: string, 
    options: Partial<PDFOptions> = {}
  ): Promise<Blob> {
    const finalOptions = { ...this.defaultOptions, ...options };
    
    PDFDebugger.log('Generating PDF preview', { elementId });

    const element = document.getElementById(elementId) as HTMLElement;
    if (!element) {
      throw new Error(`Element with id '${elementId}' not found`);
    }

    const validation = ElementOptimizer.validateElement(element);
    if (!validation.valid) {
      throw new Error(`Element validation failed: ${validation.issues.join(', ')}`);
    }

    await FontManager.ensureFontsLoaded();
    const restoreStyles = ElementOptimizer.optimizeForPDF(element);

    try {
      await new Promise(resolve => setTimeout(resolve, 200));

      const pdfOptions = this.createHTML2PDFOptions(finalOptions);
      
      const pdfBlob = await html2pdf()
        .set(pdfOptions)
        .from(element)
        .outputPdf('blob');

      PDFDebugger.log('PDF preview generated successfully');
      
      return pdfBlob;
    } finally {
      restoreStyles();
    }
  }

  static createHTML2PDFOptions(options: PDFOptions) {
    return {
      margin: options.margin,
      filename: options.fileName,
      image: { 
        type: 'jpeg', 
        quality: options.quality 
      },
      html2canvas: {
        scale: options.scale,
        useCORS: true,
        allowTaint: false,
        backgroundColor: '#ffffff',
        logging: options.debug,
        letterRendering: true,
        foreignObjectRendering: false,
        removeContainer: false,
        imageTimeout: 30000,
        width: options.format === 'letter' ? 816 : 794, // Letter: 8.5in, A4: 8.27in at 96 DPI
        windowWidth: 1200,
        scrollX: 0,
        scrollY: 0,
        onclone: (clonedDoc: Document) => {
          // Copy all stylesheets from the original document
          const allStylesheets = document.querySelectorAll('link[rel="stylesheet"], style');
          allStylesheets.forEach((stylesheet) => {
            const clonedStylesheet = stylesheet.cloneNode(true);
            clonedDoc.head.appendChild(clonedStylesheet);
          });

          // Apply additional PDF-specific styles to cloned document
          const style = clonedDoc.createElement('style');
          style.textContent = `
            * {
              -webkit-print-color-adjust: exact !important;
              color-adjust: exact !important;
              print-color-adjust: exact !important;
              box-sizing: border-box !important;
            }
            @page {
              margin: ${Array.isArray(options.margin) ? options.margin.map(m => `${m}in`).join(' ') : `${options.margin}in`};
              size: ${options.format};
            }
            body {
              margin: 0;
              padding: 0;
            }
            /* Prevent awkward page breaks */
            section, .resume-section, [class*="section"] {
              page-break-inside: avoid !important;
              break-inside: avoid !important;
            }
            .experience-item, .education-item, .project-item, [class*="item"] {
              page-break-inside: avoid !important;
              break-inside: avoid !important;
            }
            h1, h2, h3, h4, h5, h6 {
              page-break-after: avoid !important;
              break-after: avoid !important;
              page-break-inside: avoid !important;
              break-inside: avoid !important;
            }
            /* Ensure continuous flow */
            .pdf-resume-container {
              page-break-inside: auto !important;
              break-inside: auto !important;
            }
          `;
          clonedDoc.head.appendChild(style);
        }
      },
      jsPDF: {
        unit: 'in',
        format: options.format,
        orientation: options.orientation,
        compress: true,
        precision: 16
      },
      pagebreak: {
        mode: ['css', 'legacy'],
        before: '.page-break-before',
        after: '.page-break-after',
        avoid: 'section, .resume-section, .experience-item, .education-item, .project-item, h2, h3'
      }
    };
  }

  // Alternative PDF generation method using browser's print function
  static async generatePrintPDF(elementId: string): Promise<void> {
    PDFDebugger.log('Using browser print method as fallback');
    
    const element = document.getElementById(elementId) as HTMLElement;
    if (!element) {
      throw new Error(`Element with id '${elementId}' not found`);
    }

    // Create a new window with just the resume content
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      throw new Error('Failed to open print window');
    }

    // Copy the resume content and styles
    const html = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Resume PDF</title>
          <link rel="stylesheet" href="/src/styles/pdf-optimized.css">
          <style>
            @media print {
              body { margin: 0; padding: 0; }
              .pdf-resume-container { 
                width: 8.5in; 
                margin: 0; 
                padding: 0.5in;
                page-break-inside: avoid;
              }
            }
          </style>
        </head>
        <body>
          ${element.outerHTML}
        </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();

    // Wait for content to load, then print
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 1000);
  }

  // Get debug logs
  static getDebugLogs(): string[] {
    return PDFDebugger.getLogs();
  }

  // Test PDF generation with minimal options (for debugging)
  static async testPDF(elementId: string): Promise<void> {
    PDFDebugger.log('Running PDF test with minimal options');
    
    const testOptions: PDFOptions = {
      fileName: 'test-resume.pdf',
      margin: 0.5,
      format: 'letter',
      quality: 0.8,
      scale: 1.5,
      debug: true
    };

    try {
      await this.generatePDF(elementId, testOptions);
      PDFDebugger.log('PDF test completed successfully');
    } catch (error) {
      PDFDebugger.error('PDF test failed', error);
      throw error;
    }
  }
}

// Export utility functions
export const pdfUtils = {
  validateElement: ElementOptimizer.validateElement,
  optimizeForPDF: ElementOptimizer.optimizeForPDF,
  ensureFontsLoaded: FontManager.ensureFontsLoaded,
  generatePDF: EnhancedPDFGenerator.generatePDF.bind(EnhancedPDFGenerator),
  previewPDF: EnhancedPDFGenerator.previewPDF.bind(EnhancedPDFGenerator),
  testPDF: EnhancedPDFGenerator.testPDF.bind(EnhancedPDFGenerator),
  printPDF: EnhancedPDFGenerator.generatePrintPDF.bind(EnhancedPDFGenerator),
  getDebugLogs: EnhancedPDFGenerator.getDebugLogs.bind(EnhancedPDFGenerator)
};

export default EnhancedPDFGenerator;