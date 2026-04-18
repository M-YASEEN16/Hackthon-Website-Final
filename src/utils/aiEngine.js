/**
 * AI Engine for HelpHub - Pure logic-based interactions
 * No external API calls, keyword and rule-based.
 */

const CATEGORY_KEYWORDS = {
  'error|bug|fix|debug|crash|not working': 'Debugging',
  'react|vue|html|css|javascript|frontend|responsive|layout': 'Web Development',
  'figma|design|ui|ux|poster|wireframe|mockup': 'Design',
  'python|data|analysis|ml|machine learning': 'Data Science',
  'interview|internship|career|resume|job': 'Career',
  'mentor|advice|guidance|stuck|confused': 'Community',
};

const URGENCY_KEYWORDS = {
  'urgent|asap|tonight|today|deadline|tomorrow|demo day|submission': 'High',
  'soon|this week|few days': 'Medium',
};

const KNOWN_SKILLS = [
  'React', 'JavaScript', 'HTML', 'CSS', 'Figma', 'UI/UX', 'Python', 'Node.js', 
  'Firebase', 'Tailwind', 'Git', 'GitHub', 'SQL', 'Data Science', 'Machine Learning'
];

export function detectCategory(text = '') {
  const content = text.toLowerCase();
  for (const [pattern, category] of Object.entries(CATEGORY_KEYWORDS)) {
    const regex = new RegExp(pattern);
    if (regex.test(content)) return category;
  }
  return 'General';
}

export function detectUrgency(text = '') {
  const content = text.toLowerCase();
  for (const [pattern, urgency] of Object.entries(URGENCY_KEYWORDS)) {
    const regex = new RegExp(pattern);
    if (regex.test(content)) return urgency;
  }
  return 'Low';
}

export function generateTags(text = '') {
  const content = text.toLowerCase();
  const tags = KNOWN_SKILLS.filter(skill => 
    content.includes(skill.toLowerCase())
  );
  return tags;
}

export function rewriteDescription(text = '') {
  if (!text.trim()) return '';
  const prefix = "Hello community, I'm reaching out because ";
  const suffix = " Looking forward to collaborating with someone who can help with this.";
  return `${prefix}${text.charAt(0).toLowerCase()}${text.slice(1)}.${suffix}`;
}

export function generateSummary(title, description, tags) {
  if (!title || !description) return "No sufficient data to generate summary.";
  const tagStr = tags.length > 0 ? ` focused on ${tags.join(', ')}` : "";
  return `This is a request for ${title.toLowerCase()}${tagStr}. The requester is describing a situation involving "${description.substring(0, 50)}...".`;
}

export function getTrendingCategory(requests = []) {
  if (requests.length === 0) return 'None';
  const counts = requests.reduce((acc, req) => {
    acc[req.category] = (acc[req.category] || 0) + 1;
    return acc;
  }, {});
  return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
}

export function getAIRecommendations(requests = []) {
  return requests
    .filter(req => req.status === 'Open')
    .sort((a, b) => {
      const urgencyScore = { 'High': 3, 'Medium': 2, 'Low': 1 };
      return urgencyScore[b.urgency] - urgencyScore[a.urgency];
    });
}

export function suggestSkillsFromInput(skillsInput = []) {
  const skillSuggestions = {
    'react': ['Frontend Help', 'Debugging', 'UI Fixes', 'Code Review'],
    'vue': ['Frontend Help', 'Debugging', 'UI Fixes', 'Code Review'],
    'angular': ['Frontend Help', 'Debugging', 'UI Fixes', 'Code Review'],
    'figma': ['Design Review', 'Poster Feedback', 'UI Critique'],
    'sketch': ['Design Review', 'Poster Feedback', 'UI Critique'],
    'design': ['Design Review', 'Poster Feedback', 'UI Critique'],
    'python': ['Data Analysis Help', 'Script Debugging', 'ML Guidance'],
    'data': ['Data Analysis Help', 'Script Debugging', 'ML Guidance'],
    'javascript': ['JS Debugging', 'DOM Issues', 'Frontend Logic'],
  };

  let suggestions = [];
  skillsInput.forEach(skill => {
    const normalized = skill.toLowerCase();
    if (skillSuggestions[normalized]) {
      suggestions = [...suggestions, ...skillSuggestions[normalized]];
    }
  });
  return [...new Set(suggestions)];
}

export function suggestHelpNeeded(skillsInput = []) {
  const helpMap = {
    'react': ['Backend Integration', 'Advanced State Management'],
    'python': ['Data Visualization', 'Deployment'],
    'figma': ['Copywriting', 'Component Systems'],
  };
  
  let needs = [];
  skillsInput.forEach(skill => {
    const normalized = skill.toLowerCase();
    if (helpMap[normalized]) {
      needs = [...needs, ...helpMap[normalized]];
    }
  });
  return [...new Set(needs)];
}
