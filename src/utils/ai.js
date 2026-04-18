/**
 * Helplytics AI - Rule-based AI Logic
 * 
 * This module contains logic for:
 * 1. Skill suggestions based on interests
 * 2. Auto-categorization of help requests
 * 3. Smart tagging based on descriptions
 * 4. Description clarity improvements (Rewrite suggestions)
 */

const CATEGORY_KEYWORDS = {
  debugging: ['error', 'bug', 'crash', 'not working', 'fix', 'issue', 'broken', 'failed'],
  development: ['build', 'create', 'setup', 'implement', 'code', 'frontend', 'backend', 'api'],
  design: ['ui', 'ux', 'style', 'css', 'layout', 'color', 'figma', 'look'],
  optimization: ['slow', 'performance', 'fast', 'heavy', 'speed', 'optimize'],
  deployment: ['hosting', 'vercel', 'netlify', 'aws', 'docker', 'ci/cd', 'deploy'],
  marketing: ['seo', 'traffic', 'ads', 'growth', 'users', 'content'],
};

const SKILL_MAP = {
  react: ['Frontend Development', 'React Hooks', 'State Management', 'JSX'],
  javascript: ['Web Development', 'ES6+', 'Node.js', 'DOM Manipulation'],
  python: ['Data Science', 'Backend Development', 'Automation', 'Scripting'],
  design: ['UI/UX Design', 'Visual Hierarchy', 'Typography', 'Color Theory'],
  firebase: ['NoSQL Databases', 'Authentication', 'Cloud Functions', 'Hosting'],
  nodejs: ['Express.js', 'API Design', 'Middleware', 'JWT'],
};

/**
 * Suggests skills based on user input
 * @param {string} input - User input string (e.g. "I know React and Design")
 * @returns {string[]} Array of suggested skills
 */
export const suggestSkills = (input) => {
  const lowercaseInput = input.toLowerCase();
  const suggestions = new Set();

  Object.keys(SKILL_MAP).forEach(key => {
    if (lowercaseInput.includes(key)) {
      SKILL_MAP[key].forEach(skill => suggestions.add(skill));
    }
  });

  // Default suggestions if nothing matches
  if (suggestions.size === 0) {
    return ['General Problem Solving', 'Community Support', 'Team Collaboration'];
  }

  return Array.from(suggestions);
};

/**
 * Detects the category of a request based on description
 * @param {string} description 
 * @returns {string} Detected category
 */
export const detectCategory = (description) => {
  const lowercaseDesc = description.toLowerCase();
  let detected = 'general';
  let maxMatches = 0;

  Object.entries(CATEGORY_KEYWORDS).forEach(([category, keywords]) => {
    let matches = 0;
    keywords.forEach(keyword => {
      if (lowercaseDesc.includes(keyword)) matches++;
    });

    if (matches > maxMatches) {
      maxMatches = matches;
      detected = category;
    }
  });

  return detected;
};

/**
 * Generates tags from a description
 * @param {string} description 
 * @returns {string[]} Suggested tags
 */
export const generateTags = (description) => {
  const lowercaseDesc = description.toLowerCase();
  const tags = new Set();
  
  // Extract keywords that could be tags
  const commonTech = ['react', 'vue', 'angular', 'node', 'express', 'mongodb', 'sql', 'python', 'java', 'c++', 'design', 'ui', 'ux', 'api', 'auth'];
  
  commonTech.forEach(tech => {
    if (lowercaseDesc.includes(tech)) tags.add(tech);
  });

  // Add category-related tags
  const category = detectCategory(description);
  if (category !== 'general') tags.add(category);

  return Array.from(tags);
};

/**
 * Suggests a rewrite for clarity
 * @param {string} description 
 * @returns {string} Improved description suggestion
 */
export const suggestRewrite = (description) => {
  if (description.length < 10) return description;
  
  let improved = description.trim();
  
  // Basic rule: Ensure it starts with a capital letter
  improved = improved.charAt(0).toUpperCase() + improved.slice(1);
  
  // Basic rule: Ensure it ends with a period
  if (!improved.endsWith('.')) improved += '.';

  // Suggest adding more detail if it's too short
  if (improved.split(' ').length < 5) {
    return `${improved} (AI Tip: Consider adding more context about your specific issue for better help.)`;
  }

  return improved;
};

/**
 * Generates a short summary of a request
 * @param {string} description 
 * @returns {string} Summary
 */
export const summarizeRequest = (description) => {
  const sentences = description.split(/[.!?]/);
  const firstSentence = sentences[0].trim();
  
  if (firstSentence.length > 100) {
    return firstSentence.substring(0, 97) + '...';
  }
  
  return firstSentence || "No description provided.";
};
