// components/KeyboardScrollView.tsx
import React from 'react';
import { 
  ScrollView, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollViewProps, 
  StyleProp, 
  ViewStyle 
} from 'react-native';

interface KeyboardScrollViewProps extends ScrollViewProps {
  contentContainerStyle?: StyleProp<ViewStyle>;
}

const KeyboardScrollView: React.FC<KeyboardScrollViewProps> = ({ 
  children, 
  contentContainerStyle,
  ...props 
}) => {
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
    >
      <ScrollView
        {...props}
        contentContainerStyle={[{ paddingBottom: 0 },contentContainerStyle ]}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

export default KeyboardScrollView;