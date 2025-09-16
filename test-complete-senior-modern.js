import fetch from 'node-fetch';
import fs from 'fs';

// Comprehensive test resume with ALL sections to verify Senior Modern template
const comprehensiveResumeText = `Dr. Sarah Johnson
Senior Research Scientist & Program Manager
sarah.johnson@email.com | (555) 234-5678 | linkedin.com/in/sarahjohnson | github.com/sarahjohnson

SUMMARY
Accomplished Senior Research Scientist with 8+ years of experience in artificial intelligence, machine learning, and data science. Led multidisciplinary teams, published 15+ peer-reviewed papers, and developed innovative solutions for Fortune 500 companies. Expertise in deep learning, computer vision, and natural language processing with strong program management and leadership skills.

EXPERIENCE

Senior Research Scientist & Team Lead - TechGlobal Corp
January 2020 - Present
San Francisco, CA
• Led a team of 12 researchers and engineers developing AI solutions for autonomous systems
• Published 8 peer-reviewed papers in top-tier conferences (ICML, NeurIPS, ICLR)
• Managed $2.5M research budget and coordinated with external academic partnerships
• Developed novel deep learning architectures improving object detection accuracy by 23%
• Mentored 6 junior researchers and established best practices for research methodology

Research Scientist - InnovateAI Labs
June 2018 - December 2019
Boston, MA
• Designed and implemented machine learning models for medical image analysis
• Collaborated with radiologists to develop AI-assisted diagnostic tools
• Improved diagnostic accuracy by 35% through advanced computer vision techniques
• Presented research findings at 5 international conferences
• Filed 3 patents for novel medical imaging algorithms

Software Engineer & Researcher - DataScience Inc
September 2016 - May 2018
Remote
• Built scalable machine learning pipelines processing 10TB+ of data daily
• Developed recommendation systems serving 2M+ users with 94% accuracy
• Implemented distributed computing solutions using Apache Spark and Kubernetes
• Contributed to open-source projects with 1000+ GitHub stars

EDUCATION

Ph.D. in Computer Science
Stanford University
2014 - 2016
Dissertation: "Deep Learning Approaches for Multi-Modal Sensor Fusion"
Advisor: Prof. Andrew Ng
GPA: 3.9/4.0

Master of Science in Computer Science
Massachusetts Institute of Technology
2012 - 2014
Concentration: Artificial Intelligence and Machine Learning
GPA: 3.8/4.0

Bachelor of Science in Computer Science
University of California, Berkeley
2008 - 2012
Magna Cum Laude, Phi Beta Kappa
GPA: 3.9/4.0

SKILLS
Programming Languages: Python, C++, Java, R, MATLAB, JavaScript
Machine Learning: TensorFlow, PyTorch, Scikit-learn, Keras, XGBoost
Cloud Platforms: AWS, Google Cloud Platform, Microsoft Azure
Data Science: Pandas, NumPy, Matplotlib, Jupyter, Apache Spark
DevOps: Docker, Kubernetes, Jenkins, Git, CI/CD pipelines
Research: Statistical Analysis, Experimental Design, Academic Writing

CERTIFICATIONS
• AWS Certified Machine Learning - Specialty (2023)
• Google Cloud Professional Data Engineer (2022)
• Certified Scrum Master (CSM) (2021)
• Project Management Professional (PMP) (2020)

PROJECTS

AutoDrive Vision System
Led development of computer vision system for autonomous vehicles achieving 99.7% accuracy in object detection. Deployed on 500+ test vehicles across 3 countries. Technologies: Python, TensorFlow, OpenCV, ROS.

Medical Imaging AI Platform
Built end-to-end AI platform for medical image analysis used by 50+ hospitals. Reduced diagnostic time by 60% while maintaining 98% accuracy. Technologies: PyTorch, Docker, Kubernetes, React.

Open Source ML Library
Created and maintained popular machine learning library with 2000+ stars on GitHub. Used by researchers worldwide for time series analysis. Technologies: Python, scikit-learn, NumPy.

PUBLICATIONS

1. Johnson, S., et al. "Multi-Modal Deep Learning for Autonomous Navigation." Proceedings of the 36th International Conference on Machine Learning (ICML), 2019.

2. Johnson, S., Smith, A. "Attention Mechanisms in Medical Image Segmentation." Nature Machine Intelligence, vol. 3, pp. 245-256, 2021.

3. Johnson, S., Brown, M., Davis, R. "Federated Learning for Healthcare Applications." IEEE Transactions on Medical Imaging, vol. 40, no. 8, pp. 2156-2167, 2021.

4. Johnson, S., et al. "Transformer Networks for Computer Vision: A Comprehensive Survey." IEEE Computer Society Conference on Computer Vision and Pattern Recognition (CVPR), 2022.

5. Johnson, S., Wilson, K. "Ethical AI in Healthcare: Challenges and Solutions." Journal of Medical Internet Research, vol. 24, no. 3, e28934, 2022.

AWARDS & ACHIEVEMENTS
• Best Paper Award - International Conference on Machine Learning (2019)
• Rising Star Award - Women in AI (2020)
• Outstanding Researcher Award - TechGlobal Corp (2021)
• Top 40 Under 40 in Technology - Tech Magazine (2022)
• IEEE Fellow Recognition (2023)

ACADEMIC SERVICES
• Program Committee Member - International Conference on Machine Learning (2020-2023)
• Editorial Board Member - Journal of Artificial Intelligence Research (2021-present)
• Reviewer - Nature Machine Intelligence, ICML, NeurIPS, ICLR (2018-present)
• Organizer - Women in Machine Learning Workshop (2019-2022)
• PhD Thesis Committee Member - Stanford University (2020-present)

INTERNSHIPS

Research Intern - Google DeepMind
Summer 2015
London, UK
• Developed novel reinforcement learning algorithms for game playing agents
• Contributed to AlphaGo research project during critical development phase
• Published work in Nature journal with 500+ citations
• Mentored by Dr. David Silver and Prof. Demis Hassabis

Research Intern - Microsoft Research
Summer 2014
Redmond, WA
• Worked on natural language processing models for conversational AI
• Improved dialogue system accuracy by 28% through attention mechanisms
• Collaborated with Cortana development team on production features

HONORS
• Fulbright Scholar - Research Fellowship (2013)
• NSF Graduate Research Fellowship (2014-2017)
• Google PhD Fellowship in Machine Learning (2015)
• Outstanding Graduate Student Award - MIT (2014)
• Phi Beta Kappa Honor Society (2012)`;

console.log('🚀 Testing Complete Senior Modern Template with All Sections\n');

async function testComprehensiveTemplate() {
  try {
    console.log('📤 Sending comprehensive resume for optimization...');
    
    const response = await fetch('http://localhost:3007/api/optimize-resume', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        fileData: comprehensiveResumeText,
        targetRole: 'data-scientist'
      })
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const result = await response.json();
    console.log('✅ Resume optimization successful!');
    
    // Use data wrapper if needed
    const data = result.data || result;
    const templates = data.templates;
    
    console.log(`\n📋 Generated ${templates.length} templates:`);
    templates.forEach((template, index) => {
      console.log(`${index + 1}. ${template.name} (${template.style})`);
    });
    
    // Find and analyze Senior Modern template
    const seniorModernTemplate = templates.find(t => 
      t.style === 'senior-modern' || t.name.includes('Senior Modern')
    );
    
    if (seniorModernTemplate) {
      console.log('\n🎯 Senior Modern Template Analysis:');
      console.log(`   Name: ${seniorModernTemplate.name}`);
      console.log(`   Style: ${seniorModernTemplate.style}`);
      
      const content = seniorModernTemplate.content;
      console.log('\n📊 Content Sections Available:');
      
      // Check all possible sections
      const sections = [
        { key: 'name', label: 'Name', value: content.name },
        { key: 'contact', label: 'Contact Info', value: content.contact },
        { key: 'summary', label: 'Executive Summary', value: content.summary },
        { key: 'skills', label: 'Skills/Competencies', value: content.skills },
        { key: 'experience', label: 'Professional Experience', value: content.experience },
        { key: 'education', label: 'Education', value: content.education },
        { key: 'projects', label: 'Projects', value: content.projects },
        { key: 'certifications', label: 'Certifications', value: content.certifications },
        { key: 'awards', label: 'Awards & Achievements', value: content.awards },
        { key: 'publications', label: 'Publications', value: content.publications },
        { key: 'internships', label: 'Internships', value: content.internships },
        { key: 'academic_services', label: 'Academic Services', value: content.academic_services },
        { key: 'honors', label: 'Honors', value: content.honors }
      ];
      
      sections.forEach(section => {
        const hasContent = section.value && 
          (Array.isArray(section.value) ? section.value.length > 0 : 
           typeof section.value === 'object' ? Object.keys(section.value).length > 0 : 
           section.value.length > 0);
        
        const status = hasContent ? '✅' : '❌';
        const count = Array.isArray(section.value) ? ` (${section.value.length} items)` : '';
        console.log(`   ${status} ${section.label}${count}`);
      });
      
      // Save the comprehensive template for inspection
      fs.writeFileSync(
        'comprehensive-senior-modern-template.json', 
        JSON.stringify(seniorModernTemplate, null, 2)
      );
      console.log('\n📁 Complete Senior Modern template saved to comprehensive-senior-modern-template.json');
      
      console.log('\n📊 Template Statistics:');
      console.log(`   Experience Entries: ${content.experience?.length || 0}`);
      console.log(`   Education Entries: ${content.education?.length || 0}`);
      console.log(`   Skills Count: ${content.skills?.length || 0}`);
      console.log(`   Publications: ${content.publications?.length || 0}`);
      console.log(`   Projects: ${content.projects?.length || 0}`);
      console.log(`   Certifications: ${content.certifications?.length || 0}`);
      console.log(`   Awards: ${content.awards?.length || 0}`);
      console.log(`   Internships: ${content.internships?.length || 0}`);
      console.log(`   Academic Services: ${content.academic_services?.length || 0}`);
      
    } else {
      console.log('❌ Senior Modern template not found!');
      console.log('Available templates:', templates.map(t => `${t.name} (${t.style})`));
    }
    
    return result;
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    throw error;
  }
}

// Run the test
testComprehensiveTemplate()
  .then(() => {
    console.log('\n🎉 Comprehensive Senior Modern template test completed successfully!');
    console.log('\n💡 Next: Test the React component rendering with all sections');
    process.exit(0);
  })
  .catch((error) => {
    console.error('\n💥 Test failed:', error);
    process.exit(1);
  });