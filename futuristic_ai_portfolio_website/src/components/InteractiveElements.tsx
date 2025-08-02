import { useEffect } from "react";

export function InteractiveElements() {
  useEffect(() => {
    // Hide default cursor
    document.body.style.cursor = 'none';
    
    // Add magnetic effect to buttons
    const addMagneticEffect = () => {
      const buttons = document.querySelectorAll('button, a[href], [role="button"]');
      
      buttons.forEach(button => {
        const handleMouseMove = (e: Event) => {
          const mouseEvent = e as MouseEvent;
          const rect = button.getBoundingClientRect();
          const x = mouseEvent.clientX - rect.left - rect.width / 2;
          const y = mouseEvent.clientY - rect.top - rect.height / 2;
          
          const distance = Math.sqrt(x * x + y * y);
          const maxDistance = 50;
          
          if (distance < maxDistance) {
            const force = (maxDistance - distance) / maxDistance;
            const moveX = x * force * 0.3;
            const moveY = y * force * 0.3;
            
            (button as HTMLElement).style.transform = `translate(${moveX}px, ${moveY}px) scale(1.05)`;
          }
        };
        
        const handleMouseLeave = () => {
          (button as HTMLElement).style.transform = 'translate(0px, 0px) scale(1)';
        };
        
        button.addEventListener('mousemove', handleMouseMove);
        button.addEventListener('mouseleave', handleMouseLeave);
        
        // Cleanup function
        return () => {
          button.removeEventListener('mousemove', handleMouseMove);
          button.removeEventListener('mouseleave', handleMouseLeave);
        };
      });
    };
    
    // Initial setup
    addMagneticEffect();
    
    // Re-apply when new elements are added
    const observer = new MutationObserver(addMagneticEffect);
    observer.observe(document.body, { childList: true, subtree: true });
    
    return () => {
      document.body.style.cursor = 'auto';
      observer.disconnect();
    };
  }, []);

  return null;
}
