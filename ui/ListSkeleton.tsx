import { View } from "react-native";
import Skeleton from "./Skeleton";

interface ListSkeletonProps {
    size?: number;
    height?: number;
    className?: string;
}

export default function ListSkeleton({ size = 4, height = 28, className }: ListSkeletonProps) {
    // Mapeo de alturas comunes a clases de Tailwind
    const heightClasses: { [key: number]: string } = {
        14 : 'h-14',
        16: 'h-16',
        20: 'h-20',
        24: 'h-24',
        28: 'h-28',
        32: 'h-32',
        40: 'h-40',
        48: 'h-48',
    };

    const heightClass = heightClasses[height] || `h-[${height}px]`;

    return (
        <View>
            {Array.from({ length: size }).map((_, index) => (
                <Skeleton
                    key={index}
                    className={`m-2 my-4 rounded-2xl ${heightClass} ${className}`}
                />
            ))}
        </View>
    )
}