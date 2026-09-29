"use client"

import MaterialIcons from "@expo/vector-icons/MaterialIcons"
import type React from "react"
import { useEffect, useRef, useState } from "react"
import {
  Animated,
  Dimensions,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native"

interface EnePickerProps {
  label?: string
  description?: string
  value?: string
  placeholder?: string
  items: { label: string; value: string }[]
  onValueChange: (value: string, label: string) => void
  disabled?: boolean
  isRequired?: boolean
  error?: string
  searchPlaceholder?: string
  className?: string
  color?: string
  classNameInput?: string
}

let globalOpenPicker: string | null = null
let nextZIndex = 1000

/**
 * Determina si un color de fondo es claro u oscuro
 * para elegir automáticamente un color de texto con buen contraste.
 */
const getContrastTextColor = (hexColor: string) => {
  const hex = hexColor.replace("#", "")

  // Si no es un HEX válido, usamos texto oscuro por defecto
  if (!/^[0-9A-Fa-f]{6}$/.test(hex)) {
    return "#111827"
  }

  const r = parseInt(hex.substring(0, 2), 16)
  const g = parseInt(hex.substring(2, 4), 16)
  const b = parseInt(hex.substring(4, 6), 16)

  // Luminancia aproximada
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255

  return luminance < 0.5 ? "#FFFFFF" : "#111827"
}

const EnePicker: React.FC<EnePickerProps> = ({
  label,
  description,
  value,
  placeholder = "Selecciona una opción",
  items,
  onValueChange,
  disabled = false,
  isRequired = false,
  error,
  searchPlaceholder = "Buscar...",
  className,
  color = "#FFFFFF",
  classNameInput
}) => {
  const [isVisible, setIsVisible] = useState(false)
  const [searchText, setSearchText] = useState("")

  const animation = useRef(new Animated.Value(0)).current
  const windowHeight = Dimensions.get("window").height
  const searchInputRef = useRef<TextInput>(null)

  const pickerId = useRef(
    Math.random().toString(36).substr(2, 9)
  ).current

  const pickerZIndex = useRef(nextZIndex++).current

  /**
   * Colores calculados automáticamente según el fondo.
   */
  const textColor = getContrastTextColor(color)

  const secondaryTextColor =
    textColor === "#FFFFFF"
      ? "rgba(255, 255, 255, 0.7)"
      : "rgba(17, 24, 39, 0.65)"

  const iconColor =
    textColor === "#FFFFFF"
      ? "rgba(255, 255, 255, 0.75)"
      : "rgba(17, 24, 39, 0.65)"

  const selectedTextColor =
    textColor === "#FFFFFF"
      ? "#93C5FD"
      : "#0066CC"

  const normalizeText = (text: string) =>
    text
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()

  // Filtered items based on search text
  const filteredItems = searchText.trim()
    ? items.filter((item) =>
        normalizeText(item.label).includes(
          normalizeText(searchText)
        )
      )
    : items

  useEffect(() => {
    if (
      globalOpenPicker !== null &&
      globalOpenPicker !== pickerId &&
      isVisible
    ) {
      setIsVisible(false)
      setSearchText("")

      Animated.timing(animation, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start()
    }
  }, [globalOpenPicker, pickerId, isVisible, animation])

  const toggleVisibility = () => {
    if (disabled) return

    if (isVisible) {
      globalOpenPicker = null
      setSearchText("")

      Animated.timing(animation, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start(() => setIsVisible(false))
    } else {
      globalOpenPicker = pickerId
      setIsVisible(true)

      Animated.timing(animation, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        // Focus search input after animation
        setTimeout(() => searchInputRef.current?.focus(), 50)
      })
    }
  }

  const handleSelect = (
    itemValue: string,
    itemLabel: string
  ) => {
    if (disabled) return

    onValueChange(itemValue, itemLabel)

    globalOpenPicker = null
    setSearchText("")

    Animated.timing(animation, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => setIsVisible(false))
  }

  const translateY = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [-10, 0],
  })

  const opacity = animation.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  })

  const rotate = animation.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "180deg"],
  })

  const selectedLabel = value
    ? items.find((item) => item.value === value)?.label
    : ""

  return (
    <View
      className={`${className ?? ""} bg-[${color}]`}
      style={[
        styles.container,
        disabled && styles.disabledContainer,
        {
          zIndex: isVisible ? pickerZIndex + 100 : 1,
        },
      ]}
    >
      {/* Encabezado */}
      <View style={{ flexDirection: "row" }}>
        {label && (
          <Text
            style={[
              styles.label,
              { color: textColor },
              disabled && styles.disabledText,
            ]}
          >
            {label}
          </Text>
        )}

        {isRequired && (
          <Text
            style={{
              marginLeft: 5,
              color: secondaryTextColor,
              fontSize: 20,
            }}
          >
            *
          </Text>
        )}
      </View>

      {/* Descripción */}
      {description && (
        <Text
          style={[
            styles.description,
            { color: secondaryTextColor },
            disabled && styles.disabledText,
          ]}
        >
          {description}
        </Text>
      )}

      {/* Selector */}
      <TouchableOpacity
        style={[
          styles.pickerButton,
          isVisible && styles.pickerButtonFocused,
          disabled && styles.disabledPickerButton,
        ]}
        className={classNameInput}
        onPress={toggleVisibility}
        activeOpacity={disabled ? 1 : 0.7}
        disabled={disabled}
      >
        <Text
          style={[
            styles.pickerText,
            {
              color: value
                ? textColor
                : secondaryTextColor,
            },
            !value && styles.placeholderText,
            disabled && styles.disabledText,
          ]}
        >
          {selectedLabel || placeholder}
        </Text>

        <Animated.View
          style={{
            transform: [{ rotate }],
            opacity: disabled ? 0.5 : 1,
          }}
        >
          <MaterialIcons
            name="arrow-drop-down"
            size={24}
            color={disabled ? "#999" : iconColor}
          />
        </Animated.View>
      </TouchableOpacity>

      {/* Error */}
      <Text style={styles.errorText}>
        {!isVisible && error}
      </Text>

      {/* Opciones */}
      {isVisible && !disabled && (
        <>
          <TouchableWithoutFeedback onPress={toggleVisibility}>
            <View
              className={`bg-[${color}]`}
              style={[
                styles.backdrop,
                {
                  zIndex: pickerZIndex + 50,
                },
              ]}
            />
          </TouchableWithoutFeedback>

          <Animated.View
            className={`bg-[${color}]`}
            style={[
              styles.optionsContainer,
              {
                opacity,
                transform: [{ translateY }],
                maxHeight: windowHeight * 0.4,
                zIndex: pickerZIndex + 60,
              },
            ]}
          >
            {/* Buscador */}
            <View
              className={`bg-[${color}]`}
              style={styles.searchContainer}
            >
              <MaterialIcons
                name="search"
                size={18}
                color={iconColor}
                style={styles.searchIcon}
              />

              <TextInput
                ref={searchInputRef}
                style={[
                  styles.searchInput,
                  {
                    color: textColor,
                  },
                ]}
                value={searchText}
                onChangeText={setSearchText}
                placeholder={searchPlaceholder}
                placeholderTextColor={secondaryTextColor}
                returnKeyType="search"
                clearButtonMode="while-editing"
                autoCorrect={false}
                autoCapitalize="none"
              />

              {searchText.length > 0 && (
                <TouchableOpacity
                  onPress={() => setSearchText("")}
                  style={styles.clearButton}
                >
                  <MaterialIcons
                    name="close"
                    size={16}
                    color={iconColor}
                  />
                </TouchableOpacity>
              )}
            </View>

            <View style={styles.divider} />

            {/* Lista */}
            <ScrollView
              className={`bg-[${color}]`}
              style={styles.scrollView}
              showsVerticalScrollIndicator={true}
              nestedScrollEnabled={true}
              keyboardShouldPersistTaps="handled"
            >
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <TouchableOpacity
                    key={item.value}
                    style={[
                      styles.option,
                      value === item.value &&
                        styles.selectedOption,
                    ]}
                    onPress={() =>
                      handleSelect(
                        item.value,
                        item.label
                      )
                    }
                  >
                    <Text
                      style={[
                        styles.optionText,
                        {
                          color: textColor,
                        },
                        value === item.value && {
                          color: selectedTextColor,
                          fontWeight: "600",
                        },
                      ]}
                    >
                      {item.label}
                    </Text>

                    {value === item.value && (
                      <MaterialIcons
                        name="check"
                        size={18}
                        color={selectedTextColor}
                      />
                    )}
                  </TouchableOpacity>
                ))
              ) : (
                <View style={styles.emptyState}>
                  <MaterialIcons
                    name="search-off"
                    size={22}
                    color={secondaryTextColor}
                  />

                  <Text
                    style={[
                      styles.emptyStateText,
                      {
                        color: secondaryTextColor,
                      },
                    ]}
                  >
                    Sin resultados
                  </Text>
                </View>
              )}
            </ScrollView>
          </Animated.View>
        </>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
    position: "relative",
  },

  disabledContainer: {
    opacity: 0.7,
  },

  label: {
    marginBottom: 2,
    fontSize: 14,
    fontWeight: "600",
  },

  description: {
    fontSize: 12,
    marginBottom: 8,
    fontStyle: "italic",
  },

  disabledText: {
    color: "#999",
  },

  pickerButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 0,
    borderRadius: 8,
  },

  pickerButtonFocused: {
    backgroundColor: "rgba(0, 102, 204, 0.05)",
  },

  disabledPickerButton: {
    backgroundColor: "rgba(0, 0, 0, 0.05)",
  },

  pickerText: {
    fontSize: 16,
    fontWeight: "500",
    paddingLeft: 10,
  },

  placeholderText: {
    fontWeight: "normal",
  },

  underline: {
    height: 1,
    backgroundColor: "#E0E0E0",
    width: "100%",
  },

  underlineFocused: {
    height: 2,
  },

  disabledUnderline: {
    backgroundColor: "#F0F0F0",
  },

  backdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },

  optionsContainer: {
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    paddingBottom: 4,

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },

  searchIcon: {
    marginRight: 8,
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    paddingVertical: 4,
  },

  clearButton: {
    padding: 4,
    marginLeft: 4,
  },

  divider: {
    height: 1,
    backgroundColor: "rgba(128, 128, 128, 0.2)",
    marginHorizontal: 8,
    marginBottom: 4,
  },

  scrollView: {
    maxHeight: 200,
  },

  option: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderRadius: 4,
  },

  selectedOption: {
    backgroundColor: "rgba(0, 102, 204, 0.1)",
  },

  optionText: {
    fontSize: 16,
  },

  selectedOptionText: {
    fontWeight: "500",
  },

  errorText: {
    color: "#D32F2F",
    fontSize: 12,
    marginTop: 4,
  },

  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 20,
    gap: 6,
  },

  emptyStateText: {
    fontSize: 14,
  },
})

export default EnePicker