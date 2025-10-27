import React, { useState, useEffect } from 'react';
import styles from './imageSlider.module.scss';

interface ImageSliderProps {
  images: string[];
}

const ImageSlider: React.FC<ImageSliderProps> = ({ images }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleChange = (index: number) => {
    setCurrentImageIndex(index);
  };


  /*-----Image slide automatically after 10 seconds-----*/
  useEffect(() => {
    const timer = setInterval(() => {
      const nextIndex = (currentImageIndex + 1) % images.length;
      setCurrentImageIndex(nextIndex);
    }, 8000);

    return () => {
      clearInterval(timer);
    };
  }, [currentImageIndex, images.length]);

  return (
    <div className={styles.sliderContainer}>
      <img src={images[currentImageIndex]} alt={`Image ${currentImageIndex + 1}`} />
      <div className={styles.radioButtons}>
        {images.map((_, index) => (
          <input
            key={index}
            type="radio"
            name="image-radio"
            checked={index === currentImageIndex}
            onChange={() => handleChange(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default ImageSlider;
