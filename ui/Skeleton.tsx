import React from 'react';
import { View, Animated, Easing } from 'react-native';

interface SkeletonProps {
  className?: string;
  width?: any;
  height?: number | string;
  borderRadius?: number;
  variant?: 'text' | 'circular' | 'rectangular';
}

const Skeleton: React.FC<SkeletonProps> = ({
  className = '',
}) => {
  const animatedValue = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    const animate = () => {
      animatedValue.setValue(0);
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 1500,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }).start(() => animate());
    };

    animate();
  }, []);


  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [-100, 100],
  });

  // Estilos base para el contenedor
 
  return (
    <View
      className={`overflow-hidden bg-gray-50  ${className} `}
    >
      <Animated.View
        style={{
          width: '100%',
          height: '100%',
          transform: [{ translateX }],
        }}
      >
        <View
          className="w-full h-full bg-gray-100 dark:bg-gray-100 opacity-50 "
        />
      </Animated.View>
    </View>
  );
};

export default Skeleton;