/**
 * Scroll Animations using IntersectionObserver API
 * Provides fade-in and slide-up animations for elements as they enter the viewport
 */

class ScrollAnimations {
  constructor() {
    this.observer = null;
    this.init();
  }

  init() {
    // Check if IntersectionObserver is supported
    if (!('IntersectionObserver' in window)) {
      console.warn('IntersectionObserver not supported, animations disabled');
      return;
    }

    // Create intersection observer with options
    this.observer = new IntersectionObserver(
      (entries) => this.handleIntersection(entries),
      {
        threshold: 0.1, // Trigger when 10% of element is visible
        rootMargin: '0px 0px -50px 0px' // Start animation slightly before element enters viewport
      }
    );

    // Start observing elements when DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => this.observeElements());
    } else {
      this.observeElements();
    }
  }

  observeElements() {
    // Find all elements with the scroll-animate class
    const elements = document.querySelectorAll('.scroll-animate');
    
    elements.forEach((element) => {
      this.observer.observe(element);
    });
  }

  handleIntersection(entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Add the animate class to trigger the animation
        entry.target.classList.add('animate');
        
        // Stop observing this element after animation
        this.observer.unobserve(entry.target);
      }
    });
  }

  // Method to add new elements to observe (useful for dynamically loaded content)
  observeElement(element) {
    if (this.observer && element) {
      this.observer.observe(element);
    }
  }

  // Method to observe multiple elements
  observeElements(elements) {
    if (this.observer && elements) {
      elements.forEach(element => this.observer.observe(element));
    }
  }

  // Cleanup method
  destroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}

// Initialize scroll animations when the script loads
const scrollAnimations = new ScrollAnimations();

// Export for potential use in other scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = ScrollAnimations;
} else if (typeof window !== 'undefined') {
  window.ScrollAnimations = ScrollAnimations;
}
