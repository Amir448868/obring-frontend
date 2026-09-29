import React, { useRef, useState } from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View
} from 'react-native';

interface EneInputProps extends TextInputProps {
  label?: string;
  error?: string;
  description?: string;
  isRequired?: boolean;
  disabled?: boolean;
}

const EneInput: React.FC<EneInputProps> = ({
  label,
  description,
  error,
  onFocus,
  onBlur,
  style,
  isRequired = false,
  disabled = false,
  editable = true,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const animation = useRef(new Animated.Value(0)).current;

  const handleFocus = (e: any) => {
    if (disabled) return;
    setIsFocused(true);
    Animated.timing(animation, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
    onFocus && onFocus(e);
  };

  const handleBlur = (e: any) => {
    if (disabled) return;
    setIsFocused(false);
    Animated.timing(animation, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
    onBlur && onBlur(e);
  };

  const borderColor = !disabled 
    ? animation.interpolate({
        inputRange: [0, 1],
        outputRange: ['#E0E0E0', 'rgba(0, 102, 204, 0.4)'],
      })
    : '#CCC';

  return (
    <View style={[styles.inputContainer]}>
      <View style={{ flexDirection: "row" }}>
        {label && (
          <Text style={[
            styles.inputLabel,
            disabled && styles.disabledLabel
          ]}>
            {label}
          </Text>
        )}
        {isRequired && <Text style={{ marginLeft: 5, color: "gray", fontSize: 20 }}>*</Text>}
      </View>
      
      {description && (
        <Text style={[
          styles.descriptionText,
          disabled && styles.disabledText
        ]}>
          {description}
        </Text>
      )}

      <Animated.View style={[
        styles.inputWrapper, 
        { borderColor },
        disabled && styles.disabledContainerInput
      ]}>
        <TextInput
          style={[
            styles.input,
            disabled && styles.disabledInput
          ]}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholderTextColor={disabled ? "#CCC" : "#999"}
          editable={!disabled && editable}
          {...props}
        />
      </Animated.View>

      {error && !disabled && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

// Componente TextArea
interface EneTextAreaProps extends TextInputProps {
  label?: string;
  error?: string;
  maxCharCount?: number;
  description?: string;
  isRequired?: boolean;
  disabled?: boolean;
}

const EneTextArea: React.FC<EneTextAreaProps> = ({
  label,
  error,
  maxCharCount,
  onFocus,
  onBlur,
  onChangeText,
  style,
  value,
  description,
  isRequired = false,
  disabled = false,
  editable = true,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [charCount, setCharCount] = useState(value?.length || 0);
  const animation = useRef(new Animated.Value(0)).current;

  const handleFocus = (e: any) => {
    if (disabled) return;
    setIsFocused(true);
    Animated.timing(animation, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
    onFocus && onFocus(e);
  };

  const handleBlur = (e: any) => {
    if (disabled) return;
    setIsFocused(false);
    Animated.timing(animation, {
      toValue: 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
    onBlur && onBlur(e);
  };

  const handleChangeText = (text: string) => {
    if (disabled) return;
    setCharCount(text.length);
    onChangeText && onChangeText(text);
  };

  const borderColor = !disabled
    ? animation.interpolate({
        inputRange: [0, 1],
        outputRange: ['#E0E0E0', 'rgba(0, 102, 204, 0.4)'],
      })
    : '#CCC';

  return (
    <View style={[styles.inputContainer, disabled && styles.disabledContainer]}>

      <View style={{ flexDirection: "row" }}>
        {label && (
          <Text style={[
            styles.inputLabel,
            disabled && styles.disabledLabel
          ]}>
            {label}
          </Text>
        )}
        {isRequired && <Text style={{ marginLeft: 5, color: "gray", fontSize: 20 }}>*</Text>}
      </View>

      {description && (
        <Text style={[
          styles.descriptionText,
          disabled && styles.disabledText
        ]}>
          {description}
        </Text>
      )}

      <Animated.View style={[
        styles.textAreaWrapper, 
        { borderColor },
        disabled && styles.disabledContainerInput
      ]}>
        <TextInput
          style={[
            styles.textArea,
            disabled && styles.disabledInput
          ]}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChangeText={handleChangeText}
          placeholderTextColor={disabled ? "#CCC" : "#999"}
          multiline
          textAlignVertical="top"
          value={value}
          editable={!disabled && editable}
          {...props}
        />
      </Animated.View>

      <View style={styles.textAreaFooter}>
        {error && !disabled && <Text style={styles.errorText}>{error}</Text>}
        {maxCharCount && !disabled && (
          <Text style={[
            styles.charCount,
            charCount > maxCharCount && styles.charCountError,
            disabled && styles.disabledText
          ]}>
            {charCount}/{maxCharCount}
          </Text>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    marginVertical: 16,
  },
  inputWrapper: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    backgroundColor: 'white',
    height: 48,
    justifyContent: 'center',
  },
  textAreaWrapper: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: 'white',
    minHeight: 100,
  },

  inputLabel: {
    color: '#333',
    marginBottom: 2,
    fontSize: 14,
    fontWeight: '600',
    outlineColor: 'transparent',
  },

  descriptionText: {
    color: '#666',
    fontSize: 12,
    marginBottom: 8,
    fontStyle: 'italic',
  },

  input: {
    color: '#333',
    fontSize: 16,
    paddingVertical: 0,
  },
  textArea: {
    color: '#333',
    fontSize: 16,
    paddingVertical: 12,
    minHeight: 100,
    outlineColor: 'transparent',
  },

  textAreaFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },

  errorText: {
    color: '#D32F2F',
    fontSize: 12,
    marginTop: 4,
  },

  charCount: {
    color: '#999',
    fontSize: 12,
  },
  charCountError: {
    color: '#D32F2F',
    fontWeight: 'bold',
  },
  disabledContainer: {
    opacity: 0.7,
  },
  disabledContainerInput:{
    backgroundColor: "rgba(0, 0, 0, 0.05)",
  },
  disabledInput: {
    color: '#999',
  },
  disabledLabel: {
    color: '#999',
  },
  disabledText: {
    color: '#CCC',
  },
});

export { EneInput, EneTextArea };