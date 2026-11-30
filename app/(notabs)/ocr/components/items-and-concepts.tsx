import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { ReceiptItem } from '../../../../base/interfaces';

interface ItemsAndConceptProps {
  items: ReceiptItem[];
  onChangeItems: (items: ReceiptItem[]) => void;
  isSubmitting: boolean;
}

export default function ItemsAndConcept({ items = [], onChangeItems, isSubmitting }: ItemsAndConceptProps) {
  
  const handleAddItem = () => {
    const newItem: ReceiptItem = {
      description: '',
      quantity: 1,
      unitPrice: 0,
      total: 0
    };
    onChangeItems([...items, newItem]);
  };

  const handleDeleteItem = (index: number) => {
    const newItems = items.filter((_, i) => i !== index);
    onChangeItems(newItems);
  };

  const handleUpdateItem = (index: number, field: keyof ReceiptItem, value: any) => {
    const newItems = items.map((item, i) => {
      if (i === index) {
        const updatedItem = { ...item };
        
        if (field === 'description') {
          updatedItem.description = value;
        } else if (field === 'quantity') {
          const numVal = value === '' ? 0 : parseInt(value, 10);
          updatedItem.quantity = isNaN(numVal) ? 0 : numVal;
          updatedItem.total = Number((updatedItem.quantity * updatedItem.unitPrice).toFixed(2));
        } else if (field === 'unitPrice') {
          // Replace comma with period for decimal parsing
          const cleanValue = value.replace(',', '.');
          const numVal = cleanValue === '' ? 0 : parseFloat(cleanValue);
          updatedItem.unitPrice = isNaN(numVal) ? 0 : numVal;
          updatedItem.total = Number((updatedItem.quantity * updatedItem.unitPrice).toFixed(2));
        } else if (field === 'total') {
          const cleanValue = value.replace(',', '.');
          const numVal = cleanValue === '' ? 0 : parseFloat(cleanValue);
          updatedItem.total = isNaN(numVal) ? 0 : numVal;
        }
        
        return updatedItem;
      }
      return item;
    });
    onChangeItems(newItems);
  };

  return (
    <View className="mb-4">
      {/* Header */}
      <View className="flex-row items-center justify-between mb-2">
              <Text style={{
                  marginBottom: 2,
                  fontSize: 14,
                  fontWeight: "600",
              }}>
                  Artículos / Conceptos
              </Text>
              <TouchableOpacity
                  onPress={handleAddItem}
                  className="w-8 h-8 rounded-md bg-blue-50 text-blue-700 border border-blue-200 flex items-center justify-center transition active:scale-95 shadow-sm"
                  accessibilityLabel="Sumar artículo o concepto"
              >
                  <MaterialIcons name="add" size={16} color="#1d4ed8" />
              </TouchableOpacity>
      </View>

      {/* Items List */}
      <View className="gap-3">
        {items.map((item, index) => {
          const subtotal = (item.quantity * item.unitPrice).toFixed(2);
          
          return (
            <View
            key={index}
            className="bg-slate-50/70 p-3 rounded-xl border border-slate-200/80 gap-2"
          >
            {/* Header */}
            <View className="flex-row items-center justify-between pb-2 border-b border-slate-200/60">
              <View className="flex-row items-center gap-2">
                <View className="px-2 py-1 rounded-lg bg-blue-100 items-center justify-center">
                  <Text className="text-sm font-black text-blue-800">
                    {index + 1}
                  </Text>
                </View>
          
                <Text className="text-sm font-bold text-slate-600">
                  Artículo
                </Text>
              </View>
          
              <TouchableOpacity
                onPress={() => handleDeleteItem(index)}
                className="p-1.5 rounded-lg active:bg-red-50"
                accessibilityLabel="Eliminar este artículo"
                disabled={isSubmitting}
              >
                <MaterialIcons
                  name="delete-outline"
                  size={20}
                  color="#ef4444"
                />
              </TouchableOpacity>
            </View>
          
            {/* Description */}
            <View className="gap-1">
              <Text className="text-xs font-semibold text-slate-500">
                Descripción
              </Text>
          
              <TextInput
                value={item.description}
                onChangeText={(val) =>
                  handleUpdateItem(index, 'description', val)
                }
                className="w-full px-3 py-2.5 bg-white border border-slate-200 rounded-lg text-sm text-slate-900"
                placeholder="Descripción del artículo..."
                placeholderTextColor="#94a3b8"
              />
            </View>
          
            <View className="flex-row items-end gap-2">
              <View className="w-14 gap-1">
                <Text className="text-xs font-semibold text-slate-500">
                  Cant.
                </Text>
          
                <TextInput
                  value={item.quantity === 0 ? '' : String(item.quantity)}
                  onChangeText={(val) =>
                    handleUpdateItem(index, 'quantity', val)
                  }
                  keyboardType="number-pad"
                  className="px-2 py-2.5 bg-white border border-slate-200 rounded-lg text-sm font-semibold  text-slate-800"
                  placeholder="1"
                  placeholderTextColor="#94a3b8"
                />
              </View>
          
              <View className="flex-1 gap-1">
                <Text className="text-xs font-semibold text-slate-500">
                  P. unitario
                </Text>
          
                <View className="flex-row items-center bg-white border border-slate-200 rounded-lg px-2">
                  <Text className="text-sm font-bold text-slate-400">
                    $
                  </Text>
          
                  <TextInput
                    value={item.unitPrice === 0 ? '' : String(item.unitPrice)}
                    onChangeText={(val) =>
                      handleUpdateItem(index, 'unitPrice', val)
                    }
                    keyboardType="decimal-pad"
                    className="flex-1 py-2.5 pl-1 text-sm font-semibold text-slate-800 "
                    placeholder="0"
                    placeholderTextColor="#94a3b8"
                  />
                </View>
              </View>
          
              <View className="flex-1 gap-1">
                <Text className="text-xs font-semibold text-slate-500">
                  Subtotal
                </Text>
          
                <View className="bg-slate-100 border border-slate-200 rounded-lg px-2 py-2.5  justify-center">
                  <Text className="text-sm font-black text-slate-900">
                    $ {parseFloat(subtotal).toLocaleString('es-AR', {
                      minimumFractionDigits: 2,
                    })}
                  </Text>
                </View>
              </View>
            </View>


          </View>
          );
        })}
      </View>
    </View>
  );
}
