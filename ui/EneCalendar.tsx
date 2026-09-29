import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import dayjs from 'dayjs';
import { useEffect, useRef, useState } from 'react';
import {
    Animated,
    StyleSheet,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View
} from 'react-native';
import DateTimePicker from 'react-native-ui-datepicker';

interface EneCalendarProps {
    label?: string;
    description?: string;
    valueProp?: string;
    placeholder?: string;
    onDateChange: (date: string) => void;
    disabled?: boolean;
    isRequired?: boolean;
    error?: string;
}

let globalOpenCalendar: string | null = null;
let nextZIndex = 1000;

export default function EneCalendar({
    label,
    description,
    valueProp,
    placeholder = 'Selecciona una fecha',
    onDateChange,
    disabled = false,
    isRequired = false,
    error
}: EneCalendarProps) {



    // const value = dayjs(valueProp?.replace(/(\d{2})\/(\d{2})\/(\d{4})/, '$3-$2-$1'));

    const [date, setDate] = useState(valueProp || undefined);
    const [isVisible, setIsVisible] = useState(false);
    const animation = useRef(new Animated.Value(0)).current;

    const calendarId = useRef(Math.random().toString(36).substr(2, 9)).current;
    const calendarZIndex = useRef(nextZIndex++).current;

    useEffect(() => {
        if (globalOpenCalendar !== null && globalOpenCalendar !== calendarId && isVisible) {
            setIsVisible(false);
            Animated.timing(animation, {
                toValue: 0,
                duration: 200,
                useNativeDriver: true,
            }).start();
        }
    }, [globalOpenCalendar, calendarId, isVisible, animation]);

    const toggleVisibility = () => {
        if (disabled) return;

        if (isVisible) {
            globalOpenCalendar = null;
            Animated.timing(animation, {
                toValue: 0,
                duration: 200,
                useNativeDriver: true,
            }).start(() => setIsVisible(false));
        } else {
            globalOpenCalendar = calendarId;
            setIsVisible(true);
            Animated.timing(animation, {
                toValue: 1,
                duration: 300,
                useNativeDriver: true,
            }).start();
        }
    };

    const handleDateChange = (params: any) => {
        if (disabled) return;

        const selectedDate = params.date;
        setDate(selectedDate);
        const formattedDate = dayjs(selectedDate).format('DD/MM/YYYY');
        onDateChange(formattedDate);

        // Cerrar automáticamente después de seleccionar
        globalOpenCalendar = null;
        Animated.timing(animation, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
        }).start(() => setIsVisible(false));
    };

    const handleClose = () => {
        globalOpenCalendar = null;
        Animated.timing(animation, {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
        }).start(() => setIsVisible(false));
    };

    const translateY = animation.interpolate({
        inputRange: [0, 1],
        outputRange: [-10, 0],
    });

    const opacity = animation.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 1],
    });

    const displayValue =  (date ? dayjs(date).format('DD/MM/YYYY') : '');

    return (
        <View style={[styles.container, disabled && styles.disabledContainer, { zIndex: isVisible ? calendarZIndex + 100 : 1 }]}>
            <View style={{flexDirection: "row"}}>
            {label && <Text style={[styles.label, disabled && styles.disabledText]}>{label}</Text>}
            {isRequired && <Text style ={{marginLeft: 5 , color: "gray", fontSize: 20}}>*</Text>}
            </View>
            {description && <Text style={[styles.description, disabled && styles.disabledText]}>{description}</Text>}

            <TouchableOpacity
                style={[
                    styles.pickerButton,
                    isVisible && styles.pickerButtonFocused,
                    disabled && styles.disabledPickerButton
                ]}
                className='border border-gray-300 py-4 px-2 rounded-xl'
                onPress={toggleVisibility}
                activeOpacity={disabled ? 1 : 0.7}
                disabled={disabled}
            >
                <Text style={[
                    styles.pickerText,
                     !date && styles.placeholderText,
                    disabled && styles.disabledText
                ]}>
                    {displayValue || placeholder}
                </Text>
                <Animated.View style={{ opacity: disabled ? 0.5 : 1 }}>
                    <MaterialIcons name="calendar-today" size={20} color={disabled ? "#999" : "#666"} />
                </Animated.View>
            </TouchableOpacity>

            

       

<Text style={styles.errorText}>{!isVisible && error}</Text>


            {isVisible && !disabled && (
                <>
                    <TouchableWithoutFeedback onPress={handleClose}>
                        <View style={[styles.backdrop, { zIndex: calendarZIndex + 50 }]} />
                    </TouchableWithoutFeedback>

                    <Animated.View
                        style={[
                            styles.calendarContainer,
                            {
                                opacity,
                                transform: [{ translateY }],
                                zIndex: calendarZIndex + 60,
                            }
                        ]}
                        className="border border-gray-300"
                    >
                        <DateTimePicker
                            mode="single"
                            date={date}
                            onChange={handleDateChange}
                            containerHeight={250}
                        />

                    </Animated.View>
                </>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'relative',
    },
    disabledContainer: {
        opacity: 0.7,
    },
    label: {
        color: '#333',
        marginBottom: 2,
        fontSize: 14,
        fontWeight: '600',
    },
    description: {
        color: '#666',
        fontSize: 12,
        marginBottom: 8,
        fontStyle: 'italic',
    },
    disabledText: {
        color: '#999',
    },
    pickerButton: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 0,
    },
    pickerButtonFocused: {
        backgroundColor: 'rgba(0, 102, 204, 0.05)',
    },
    errorText: {
        color: '#D32F2F',
        fontSize: 12,
        marginTop: 4,
      },
    disabledPickerButton: {
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
    },
    pickerText: {
        color: '#333',
        fontSize: 16,
        fontWeight: '500',
        paddingLeft: 10,
    },
    placeholderText: {
        color: '#999',
        fontWeight: 'normal',
    },
    underline: {
        height: 1,
        backgroundColor: '#E0E0E0',
        width: '100%',
    },
    underlineFocused: {
        height: 2,
    },
    disabledUnderline: {
        backgroundColor: '#F0F0F0',
    },
    backdrop: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
    },
    calendarContainer: {
        backgroundColor: 'white',
        borderRadius: 8,
        padding: 16,
        marginTop: 8,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
        maxWidth: 400,
        alignSelf: 'center',
        width: '100%',
        
    },
    closeButton: {
        backgroundColor: '#0066CC',
        padding: 12,
        borderRadius: 6,
        alignItems: 'center',
        marginTop: 16,
    },
    closeButtonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },

});