/********************************************************************
 * visuals.js
 * Modular Visual Vocabulary Loader (1118 total entries across 11 chapters)
 * - Initializes VISUAL_QUESTIONS and VISUAL_CATEGORIES
 * - Synchronously loads all chapter files when included via <script src="visuals.js"></script>
 ********************************************************************/

var VISUAL_QUESTIONS = window.VISUAL_QUESTIONS || [];
var VISUAL_CATEGORIES = window.VISUAL_CATEGORIES || {};
window.VISUAL_QUESTIONS = VISUAL_QUESTIONS;
window.VISUAL_CATEGORIES = VISUAL_CATEGORIES;

(function () {
  var CATEGORY_FILES = [
    'visuals-food.js',
    'visuals-drinks.js',
    'visuals-colors.js',
    'visuals-body.js',
    'visuals-flags.js',
    'visuals-animals.js',
    'visuals-symbols.js',
    'visuals-nature.js',
    'visuals-science.js',
    'visuals-landmarks-objects.js',
    'visuals-clothing.js',
    'visuals-brands.js'
  ];

  // Detect directory of visuals.js so relative paths work from any folder
  var basePath = '';
  if (document.currentScript && document.currentScript.src) {
    basePath = document.currentScript.src.replace(/[^\/]*$/, '');
  }

  for (var i = 0; i < CATEGORY_FILES.length; i++) {
    var src = basePath + CATEGORY_FILES[i];
    if (document.readyState === 'loading') {
      document.write('<script src="' + src + '"><\/script>');
    } else {
      var s = document.createElement('script');
      s.src = src;
      s.async = false;
      document.head.appendChild(s);
    }
  }
})();
