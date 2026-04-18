// ============ PATTERNS & CATEGORIES ============
const patterns = {
  name: /^[A-Za-z ]{2,50}$/,
  email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-z]{2,}$/,
  phone: /^[6-9]\d{9}$/,
  skills: /^([A-Za-z]+)(,\s*[A-Za-z]+)*$/,
  cgpa: /^([0-9]\.\d{1,2}|10(\.0{1,2})?)$/,
  year: /^(20[2-3][0-9])$/,
  linkedin: /^https:\/\/(www\.)?linkedin\.com\/in\/[A-Za-z0-9-]+$/
};

const skillCategories = {
  backend: ['java', 'python', 'nodejs', 'node.js', 'php', 'ruby', 'django', 'spring', 'express', 'laravel', 'golang', 'c#', 'csharp', '.net', 'asp.net', 'fastapi'],
  frontend: ['html', 'css', 'javascript', 'react', 'angular', 'vue', 'typescript', 'jquery', 'bootstrap', 'tailwind', 'next.js', 'nuxt'],
  database: ['sql', 'mysql', 'postgresql', 'mongodb', 'firebase', 'redis', 'cassandra', 'elasticsearch', 'dynamodb']
};

const atsKeywords = ['achievement', 'accomplished', 'improved', 'increased', 'reduced', 'developed', 'designed', 'managed', 'led', 'coordinated', 'oversaw', 'supervised', 'mentored', 'trained', 'certified', 'proficient', 'skilled', 'experience', 'education', 'project', 'responsibility'];

const achievements = {
  perfectCGPA: { icon: '🎯', name: 'Perfect CGPA', desc: 'Score 8.5+ CGPA', condition: (data) => parseFloat(data.CGPA) >= 8.5 },
  linkedinPro: { icon: '🔗', name: 'LinkedIn Pro', desc: 'Add LinkedIn', condition: (data) => !!data.LinkedIn },
  skillMaster: { icon: '🛠️', name: 'Skill Master', desc: 'Add 5+ skills', condition: (data) => data.Skills && data.Skills.length >= 5 },
  completePro: { icon: '✅', name: 'Complete Pro', desc: 'Fill all fields', condition: (data) => data.Name && data.Email && data.Phone && data.CGPA && data.Year && data.Skills && data.LinkedIn },
  atsGod: { icon: '📊', name: 'ATS God', desc: 'Score 90+%', condition: (data) => window.atsScore >= 90 },
  resumeRocker: { icon: '🚀', name: 'Resume Rocker', desc: 'Score 80+%', condition: (data) => window.atsScore >= 80 }
};

let currentStep = 1;
const totalSteps = 4;

// ============ DARK MODE ============
function initDarkMode() {
  const themeToggle = document.getElementById('themeToggle');
  const isDark = localStorage.getItem('darkMode') === 'true';
  
  if (isDark) {
    document.body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
  }
  
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const darkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', darkMode);
    themeToggle.textContent = darkMode ? '☀️' : '🌙';
  });
}

// ============ PROGRESS BAR ============
function updateProgressBar() {
  const inputs = ['name', 'email', 'phone', 'cgpa', 'year', 'skills', 'linkedin'];
  const filled = inputs.filter(id => document.getElementById(id).value.trim() !== '').length;
  const percentage = Math.round((filled / inputs.length) * 100);
  
  const progressBar = document.getElementById('progressBar');
  const progressText = document.getElementById('progressText');
  
  progressBar.style.width = percentage + '%';
  progressText.textContent = percentage + '%';
}

// ============ CONFETTI ANIMATION ============
function createConfetti() {
  const confettiContainer = document.getElementById('confetti');
  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'];
  
  for (let i = 0; i < 100; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random() * 100 + '%';
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = Math.random() * 0.2 + 's';
    piece.style.animationDuration = (Math.random() * 2 + 2.5) + 's';
    confettiContainer.appendChild(piece);
    
    setTimeout(() => piece.remove(), 3000);
  }
}

// ============ LIVE PREVIEW ============
function updateLivePreview() {
  document.getElementById('previewName').textContent = document.getElementById('name').value || '-';
  document.getElementById('previewEmail').textContent = document.getElementById('email').value || '-';
  document.getElementById('previewPhone').textContent = document.getElementById('phone').value || '-';
  document.getElementById('previewCGPA').textContent = document.getElementById('cgpa').value || '-';
  document.getElementById('previewYear').textContent = document.getElementById('year').value || '-';
  
  const skills = document.getElementById('skills').value;
  if (skills) {
    document.getElementById('previewSkills').innerHTML = skills.split(',').map(s => 
      `<span class="skill-badge">${s.trim()}</span>`
    ).join('');
  } else {
    document.getElementById('previewSkills').textContent = '-';
  }
  
  document.getElementById('previewLinkedIn').textContent = document.getElementById('linkedin').value ? '✅ Added' : '-';
}

// ============ VALIDATION ============
function validateField(id, regex, errorMsg) {
  let input = document.getElementById(id);
  let error = document.getElementById(id + "Error");

  if (!regex.test(input.value.trim())) {
    input.classList.add("invalid");
    input.classList.remove("valid");
    error.innerText = errorMsg;
    return false;
  } else {
    input.classList.add("valid");
    input.classList.remove("invalid");
    error.innerText = "";
    return true;
  }
}

// ============ REAL-TIME VALIDATION & PREVIEW ============
document.querySelectorAll("input, textarea").forEach(input => {
  input.addEventListener("input", () => {
    if (patterns[input.id]) {
      validateField(input.id, patterns[input.id], "Invalid " + input.id);
    }
    updateProgressBar();
    updateLivePreview();
  });
});

// ============ FORM WIZARD ============
function showStep(step) {
  const form = document.getElementById('resumeForm');
  const cards = form.querySelectorAll('.card');
  cards.forEach((card, index) => {
    card.style.display = index + 1 === step ? 'block' : 'none';
  });
  
  // Update wizard nav
  document.querySelectorAll('.wizard-step').forEach(s => {
    s.classList.remove('active');
    if (parseInt(s.dataset.step) === step) s.classList.add('active');
  });
  
  // Update buttons
  document.getElementById('prevBtn').style.display = step > 1 ? 'block' : 'none';
  document.getElementById('nextBtn').textContent = step === totalSteps ? '✅ Complete' : 'Next →';
  
  currentStep = step;
}

// ============ CATEGORIZE SKILLS ============
function categorizeSkill(skill) {
  const skillLower = skill.toLowerCase().trim();
  
  for (const [category, skills] of Object.entries(skillCategories)) {
    if (skills.includes(skillLower)) {
      return category;
    }
  }
  return 'other';
}

// ============ CALCULATE ATS SCORE ============
function calculateATSScore(data, resumeText) {
  let score = 0;
  
  if (data.Name) score += 10;
  if (data.Email) score += 10;
  if (data.Phone) score += 10;
  if (data.CGPA && parseFloat(data.CGPA) >= 7) score += 10;
  if (data.Skills && data.Skills.length > 0) score += 15;
  if (data.LinkedIn) score += 10;
  
  const textLower = resumeText.toLowerCase();
  let keywordCount = 0;
  atsKeywords.forEach(keyword => {
    if (textLower.includes(keyword)) keywordCount++;
  });
  score += Math.min(15, keywordCount);
  
  const actionVerbs = ['developed', 'designed', 'managed', 'led', 'coordinated'];
  const hasActionVerbs = actionVerbs.some(verb => textLower.includes(verb));
  if (hasActionVerbs) score += 10;
  
  return Math.min(100, score);
}

// ============ GENERATE ATS ANALYSIS ============
function generateATSAnalysis(data, resumeText, score) {
  const atsSection = document.getElementById('atsSection');
  const scoreText = document.getElementById('scoreText');
  const scoreRing = document.getElementById('scoreRing');
  const atsMessage = document.getElementById('atsMessage');
  const atsIssues = document.getElementById('atsIssues');
  
  atsSection.style.display = 'block';
  
  scoreText.textContent = score + '%';
  const circumference = 283;
  const offset = circumference - (score / 100) * circumference;
  scoreRing.style.strokeDashoffset = offset;
  
  let scoreColor, message;
  if (score >= 80) {
    scoreColor = '#27ae60';
    message = '✅ Excellent! Your resume is ATS optimized.';
  } else if (score >= 60) {
    scoreColor = '#f39c12';
    message = '⚠️ Good, but there\'s room for improvement.';
  } else {
    scoreColor = '#e74c3c';
    message = '❌ Needs improvement for better ATS compatibility.';
  }
  
  scoreText.style.color = scoreColor;
  atsMessage.textContent = message;
  
  atsIssues.innerHTML = '';
  const issues = [];
  
  if (!data.CGPA || parseFloat(data.CGPA) < 7) {
    issues.push('📌 CGPA is below 7.0 - highlight achievements');
  }
  if (!data.Skills || data.Skills.length < 3) {
    issues.push('📌 Add more technical skills');
  }
  if (!resumeText.match(/achieved|accomplished|improved|increased/i)) {
    issues.push('📌 Use action verbs in your resume');
  }
  if (!data.LinkedIn) {
    issues.push('📌 Add LinkedIn profile');
  }
  
  if (issues.length === 0) {
    atsIssues.innerHTML = '<p style="color: #27ae60; font-weight: bold;">✅ No issues found!</p>';
  } else {
    issues.forEach(issue => {
      const div = document.createElement('div');
      div.className = 'issue-item';
      div.textContent = issue;
      atsIssues.appendChild(div);
    });
  }
}

// ============ ACHIEVEMENTS ============
function displayAchievements(data) {
  const section = document.getElementById('achievementsSection');
  const grid = document.getElementById('achievementsGrid');
  
  section.style.display = 'block';
  grid.innerHTML = '';
  
  let unlockedCount = 0;
  
  Object.entries(achievements).forEach(([key, achievement]) => {
    const unlocked = achievement.condition(data);
    if (unlocked) unlockedCount++;
    
    const div = document.createElement('div');
    div.className = `achievement ${unlocked ? 'unlocked' : 'locked'}`;
    div.innerHTML = `
      <div class="achievement-icon">${achievement.icon}</div>
      <div class="achievement-name">${achievement.name}</div>
      <div class="achievement-desc">${achievement.desc}</div>
    `;
    grid.appendChild(div);
  });
  
  // Celebrate if high achievement rate
  if (unlockedCount >= 4) {
    createConfetti();
  }
}

// ============ DRAW CHARTS ============
function drawSkillsChart(skills) {
  const canvas = document.getElementById('skillsChart');
  if (!canvas) return;
  
  const ctx = canvas.getContext('2d');
  const categories = { backend: 0, frontend: 0, database: 0, other: 0 };
  
  skills.forEach(skill => {
    const cat = categorizeSkill(skill);
    categories[cat]++;
  });
  
  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;
  const radius = 60;
  
  const colors = ['#3498db', '#e74c3c', '#9b59b6', '#95a5a6'];
  const labels = Object.keys(categories);
  const values = Object.values(categories);
  const total = values.reduce((a, b) => a + b, 0);
  
  let startAngle = 0;
  labels.forEach((label, i) => {
    const sliceAngle = (values[i] / total) * 2 * Math.PI;
    ctx.fillStyle = colors[i];
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, startAngle, startAngle + sliceAngle);
    ctx.lineTo(centerX, centerY);
    ctx.fill();
    startAngle += sliceAngle;
  });
}

// ============ EXTRACTION & DISPLAY ============
function extractData() {
  let data = {
    Name: document.getElementById("name").value,
    Email: document.getElementById("email").value,
    Phone: document.getElementById("phone").value,
    Skills: document.getElementById("skills").value.split(",").map(s => s.trim()),
    CGPA: document.getElementById("cgpa").value,
    Year: document.getElementById("year").value,
    LinkedIn: document.getElementById("linkedin").value
  };

  let text = document.getElementById("resumeText").value;

  let extractedEmail = text.match(patterns.email);
  let extractedPhone = text.match(patterns.phone);

  if (extractedEmail) data.Extracted_Email = extractedEmail[0];
  if (extractedPhone) data.Extracted_Phone = extractedPhone[0];

  const output = document.getElementById("output");
  output.innerHTML = '';
  
  const div = document.createElement('div');
  
  let html = '<div style="font-family: monospace; line-height: 1.8;">';
  html += `<strong style="color: #4CAF50;">Name:</strong> ${data.Name}<br>`;
  html += `<strong style="color: #4CAF50;">Email:</strong> ${data.Email}<br>`;
  html += `<strong style="color: #4CAF50;">Phone:</strong> ${data.Phone}<br>`;
  html += `<strong style="color: #4CAF50;">CGPA:</strong> ${data.CGPA}<br>`;
  html += `<strong style="color: #4CAF50;">Graduation Year:</strong> ${data.Year}<br>`;
  html += `<strong style="color: #4CAF50;">LinkedIn:</strong> ${data.LinkedIn}<br>`;
  
  if (extractedEmail && extractedEmail[0] !== data.Email) {
    html += `<strong style="color: #f39c12;">Extracted Email:</strong> ${extractedEmail[0]}<br>`;
  }
  if (extractedPhone && extractedPhone[0] !== data.Phone) {
    html += `<strong style="color: #f39c12;">Extracted Phone:</strong> ${extractedPhone[0]}<br>`;
  }
  
  html += `<strong style="color: #4CAF50;">Skills:</strong><br>`;
  html += '<div class="skill-badges">';
  data.Skills.forEach(skill => {
    const category = categorizeSkill(skill);
    html += `<span class="skill-badge category-${category}">${skill}</span>`;
  });
  html += '</div>';
  
  html += '</div>';
  div.innerHTML = html;
  output.appendChild(div);

  const atsScore = calculateATSScore(data, text);
  generateATSAnalysis(data, text, atsScore);
  displayAchievements(data);
  
  document.getElementById('chartsSection').style.display = 'block';
  document.getElementById('exportSection').style.display = 'block';
  
  setTimeout(() => drawSkillsChart(data.Skills), 100);

  window.extractedData = data;
  window.atsScore = atsScore;
}

// ============ FORM SUBMIT ============
document.getElementById("resumeForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let valid = true;

  valid &= validateField("name", patterns.name, "Only letters allowed");
  valid &= validateField("email", patterns.email, "Invalid email");
  valid &= validateField("phone", patterns.phone, "Invalid phone");
  valid &= validateField("skills", patterns.skills, "Invalid format");
  valid &= validateField("cgpa", patterns.cgpa, "0-10");
  valid &= validateField("year", patterns.year, "2020-2039");
  valid &= validateField("linkedin", patterns.linkedin, "Invalid LinkedIn");

  if (valid) {
    extractData();
  }
});

// ============ WIZARD NAVIGATION ============
document.getElementById('nextBtn')?.addEventListener('click', () => {
  if (currentStep < totalSteps) {
    showStep(currentStep + 1);
  } else {
    document.getElementById('resumeForm').dispatchEvent(new Event('submit'));
  }
});

document.getElementById('prevBtn')?.addEventListener('click', () => {
  if (currentStep > 1) {
    showStep(currentStep - 1);
  }
});

document.querySelectorAll('.wizard-step').forEach(step => {
  step.addEventListener('click', () => {
    showStep(parseInt(step.dataset.step));
  });
});

// ============ DRAG & DROP ============
function initDragDrop() {
  const dragDropArea = document.getElementById('dragDropArea');
  const fileInput = document.getElementById('fileInput');
  const textarea = document.getElementById('resumeText');
  
  dragDropArea.addEventListener('click', () => fileInput.click());
  
  dragDropArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    dragDropArea.classList.add('dragover');
  });
  
  dragDropArea.addEventListener('dragleave', () => {
    dragDropArea.classList.remove('dragover');
  });
  
  dragDropArea.addEventListener('drop', (e) => {
    e.preventDefault();
    dragDropArea.classList.remove('dragover');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFile(files[0], textarea);
    }
  });
  
  fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
      handleFile(e.target.files[0], textarea);
    }
  });
}

function handleFile(file, textarea) {
  const reader = new FileReader();
  
  if (file.type === 'text/plain') {
    reader.onload = (e) => {
      textarea.value = e.target.result;
      textarea.focus();
    };
    reader.readAsText(file);
  } else {
    alert('📄 Text files supported. Please paste PDF/DOC content as text.');
  }
}

// ============ EXPORT ============
document.getElementById('exportJSON')?.addEventListener('click', () => {
  if (!window.extractedData) return;
  
  const dataToExport = {
    ...window.extractedData,
    ATS_Score: window.atsScore,
    Exported_At: new Date().toLocaleString()
  };
  
  const json = JSON.stringify(dataToExport, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'resume_data.json';
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('copyClipboard')?.addEventListener('click', () => {
  if (!window.extractedData) return;
  
  const dataToExport = {
    ...window.extractedData,
    ATS_Score: window.atsScore,
    Exported_At: new Date().toLocaleString()
  };
  
  const text = JSON.stringify(dataToExport, null, 2);
  navigator.clipboard.writeText(text).then(() => {
    alert('✅ Copied!');
  }).catch(() => {
    alert('❌ Failed');
  });
});

// ============ INITIALIZE ============
document.addEventListener('DOMContentLoaded', () => {
  initDarkMode();
  initDragDrop();
  showStep(1);
});