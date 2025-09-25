// Emergency PDF Generation Fix Script
// Run this in your browser console if you're getting blank PDFs

console.log('🔧 Running PDF Generation Diagnostic...');

// Step 1: Check if element exists
const element = document.getElementById('resume-content');
console.log('📋 Element Check:', {
  exists: !!element,
  id: element?.id,
  tagName: element?.tagName,
  className: element?.className
});

if (!element) {
  console.error('❌ ISSUE FOUND: resume-content element not found');
  
  // Try to find alternative elements
  const alternatives = [
    document.querySelector('.resume-content'),
    document.querySelector('[data-resume-content]'),
    document.querySelector('.pdf-friendly'),
    document.querySelector('.final-resume-preview')
  ];
  
  console.log('🔍 Searching for alternative elements...');
  alternatives.forEach((alt, index) => {
    if (alt) {
      console.log(`✅ Alternative ${index + 1} found:`, alt.className);
      // Temporarily add the correct ID
      alt.id = 'resume-content-temp';
    }
  });
} else {
  // Step 2: Check element properties
  const rect = element.getBoundingClientRect();
  const computed = window.getComputedStyle(element);
  
  console.log('📏 Element Dimensions:', {
    width: rect.width,
    height: rect.height,
    offsetWidth: element.offsetWidth,
    offsetHeight: element.offsetHeight
  });
  
  console.log('👁️ Element Visibility:', {
    display: computed.display,
    visibility: computed.visibility,
    opacity: computed.opacity,
    zIndex: computed.zIndex
  });
  
  console.log('📄 Element Content:', {
    hasTextContent: element.textContent.trim().length > 0,
    textLength: element.textContent.length,
    hasChildren: element.children.length > 0,
    childrenCount: element.children.length
  });
  
  // Step 3: Check for common issues
  const issues = [];
  
  if (rect.width === 0 || rect.height === 0) {
    issues.push('Element has zero dimensions');
  }
  
  if (computed.display === 'none') {
    issues.push('Element is hidden (display: none)');
  }
  
  if (computed.visibility === 'hidden') {
    issues.push('Element is hidden (visibility: hidden)');
  }
  
  if (parseFloat(computed.opacity) === 0) {
    issues.push('Element is transparent (opacity: 0)');
  }
  
  if (element.textContent.trim().length === 0 && element.children.length === 0) {
    issues.push('Element appears to be empty');
  }
  
  if (issues.length > 0) {
    console.error('❌ ISSUES FOUND:', issues);
    
    // Attempt to fix issues
    console.log('🔧 Attempting to fix issues...');
    
    element.style.display = 'block';
    element.style.visibility = 'visible';
    element.style.opacity = '1';
    element.style.position = 'static';
    element.style.width = 'auto';
    element.style.height = 'auto';
    element.style.maxWidth = 'none';
    element.style.maxHeight = 'none';
    
    console.log('✅ Applied basic fixes. Try PDF generation again.');
  } else {
    console.log('✅ Element looks good for PDF generation');
  }
}

// Step 4: Test basic PDF generation
console.log('🧪 Testing basic PDF generation...');

async function testBasicPdf() {
  const testElement = document.getElementById('resume-content') || 
                      document.getElementById('resume-content-temp') ||
                      document.querySelector('.resume-content');
  
  if (!testElement) {
    console.error('❌ No suitable element found for PDF generation');
    return;
  }
  
  try {
    // Import html2pdf if available
    if (typeof html2pdf !== 'undefined') {
      console.log('📄 Generating test PDF...');
      
      const options = {
        margin: 0.5,
        filename: 'debug-test.pdf',
        image: { type: 'jpeg', quality: 0.8 },
        html2canvas: { scale: 1.5, backgroundColor: '#ffffff' },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
      };
      
      await html2pdf().set(options).from(testElement).save();
      console.log('✅ Test PDF generated successfully!');
    } else {
      console.log('⚠️ html2pdf library not available. Using browser print...');
      window.print();
    }
  } catch (error) {
    console.error('❌ PDF generation failed:', error);
    console.log('💡 Try using the browser print function (Ctrl+P) as a workaround');
  }
}

// Run the test
testBasicPdf();

console.log('🎯 Diagnostic complete! Check the console output above for issues and fixes.');