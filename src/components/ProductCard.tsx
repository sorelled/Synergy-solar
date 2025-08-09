import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, Package } from 'lucide-react';
import { Product } from '@/types/Product';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const formatPrice = (price: number) => {
    if (price === 0) return 'Prix sur demande';
    return `${price.toLocaleString('fr-FR')} FCFA`;
  };

  const handleWhatsAppOrder = () => {
    const message = `Bonjour, je souhaite commander le produit: ${product.name}${product.price > 0 ? ` - ${formatPrice(product.price)}` : ''}. Merci de me contacter.`;
    window.open(`https://wa.me/+237693634043?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <Card className="group hover:shadow-warm transition-all duration-300 hover:-translate-y-1">
      <CardHeader>
        <div className="flex justify-between items-start mb-2">
          <Badge variant="secondary" className="text-xs">
            {product.category.replace('-', ' ')}
          </Badge>
          {product.inStock ? (
            <Badge variant="default" className="text-xs bg-green-500">
              <Package className="w-3 h-3 mr-1" />
              En stock
            </Badge>
          ) : (
            <Badge variant="destructive" className="text-xs">
              Rupture
            </Badge>
          )}
        </div>
        <CardTitle className="text-lg group-hover:text-primary transition-colors">
          {product.name}
        </CardTitle>
        <CardDescription className="text-sm">
          {product.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-primary">
            {formatPrice(product.price)}
          </span>
        </div>
        
        <Button 
          className="w-full"
          onClick={handleWhatsAppOrder}
          disabled={!product.inStock}
        >
          <MessageCircle className="w-4 h-4 mr-2" />
          Commander via WhatsApp
        </Button>
      </CardContent>
    </Card>
  );
};

export default ProductCard;