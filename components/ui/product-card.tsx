import { Product } from "@/types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star } from "lucide-react";

interface ProductCardProps {
    product: Product;
    onPurchase?: (url: string) => void;
}

export function ProductCard({ product, onPurchase }: ProductCardProps) {
    return (
        <Card className="overflow-hidden hover:shadow-md transition-shadow h-full flex flex-col">
            <div className="aspect-square relative bg-white p-4 pt-12 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={product.image}
                    alt={product.name}
                    className="object-contain w-full h-full"
                    referrerPolicy="no-referrer"
                />
                {product.deliveryType === 'rocket' && (
                    <img
                        src="/images/badge_rocket_delivery.jpg"
                        alt="로켓배송"
                        className="absolute top-2 right-2 h-6 sm:h-8 object-contain mix-blend-multiply"
                    />
                )}
                {product.deliveryType === 'rocket_global' && (
                    <img
                        src="/images/badge_rocket_global.jpg"
                        alt="로켓직구"
                        className="absolute top-2 right-2 h-6 sm:h-8 object-contain mix-blend-multiply"
                    />
                )}
            </div>
            <CardHeader className="p-4 pb-2">
                <div className="flex flex-wrap gap-1 mb-2">
                    {product.tags.map(tag => (
                        <span key={tag} className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded-md whitespace-nowrap">
                            #{tag}
                        </span>
                    ))}
                </div>
                <CardTitle className="text-base leading-tight line-clamp-2">{product.name}</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-0 pb-2">
                {/* Rating & Review Display */}
                <div className="flex flex-wrap items-center gap-1 mb-2">
                    <div className="flex text-yellow-500">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                                key={star}
                                className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${(product.rating || 0) >= star
                                    ? "fill-current"
                                    : (product.rating || 0) >= star - 0.5
                                        ? "fill-current opacity-50"
                                        : "fill-none text-slate-300"
                                    }`}
                            />
                        ))}
                    </div>
                    <span className="text-sm font-bold text-slate-700 ml-0.5">{product.rating || 0}</span>
                    <span className="text-xs text-slate-400 whitespace-nowrap">({product.reviewCount?.toLocaleString() || 0}개 후기)</span>
                </div>

                <div className="mt-1 font-bold text-lg text-slate-900">
                    {product.price.toLocaleString()}원
                </div>
            </CardContent>
            <CardFooter className="p-4 pt-0 mt-auto">
                <Button
                    className="w-full font-bold"
                    onClick={() => {
                        const url = product.affiliateUrl || "#";
                        if (onPurchase) {
                            onPurchase(url);
                        } else {
                            window.open(url, '_blank');
                        }
                    }}
                >
                    제품 보러가기
                </Button>
            </CardFooter>
        </Card>
    );
}
