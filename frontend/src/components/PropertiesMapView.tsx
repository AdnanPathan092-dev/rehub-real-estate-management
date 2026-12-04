
import React from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Bed,
  Bath,
  Eye,
  Home,
} from 'lucide-react';
import { Property } from '../types/Property';

interface PropertiesMapViewProps {
  properties: Property[];
  onPropertyClick: (property: Property) => void;
  className?: string;
}

const PropertiesMapView: React.FC<PropertiesMapViewProps> = ({
  properties,
  onPropertyClick,
  className = '',
}) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'FOR_SALE':
        return 'bg-green-100 text-green-700';
      case 'FOR_RENT':
        return 'bg-blue-100 text-blue-700';
      case 'SOLD':
        return 'bg-gray-100 text-gray-700';
      case 'RENTED':
        return 'bg-purple-100 text-purple-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  if (properties.length === 0) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-lg bg-gray-50 p-10 text-center ${className}`}
      >
        <Home className="mb-3 h-12 w-12 text-gray-400" />

        <h3 className="text-lg font-semibold text-gray-800">
          No properties found
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          Properties will appear here when available.
        </p>
      </div>
    );
  }

  return (
    <div
      className={`grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 ${className}`}
    >
      {properties.map((property, index) => (
        <motion.div
          key={property.id ?? `${property.title}-${index}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          className="overflow-hidden rounded-xl bg-white shadow-md transition-shadow hover:shadow-lg"
        >
          <div className="relative h-48 bg-gray-100">
            {property.imageUrl ? (
              <img
                src={property.imageUrl}
                alt={property.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <Home className="h-12 w-12 text-gray-400" />
              </div>
            )}

            <span
              className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(
                property.status
              )}`}
            >
              {property.status.replace('_', ' ')}
            </span>
          </div>

          <div className="p-4">
            <h3 className="truncate text-lg font-semibold text-gray-900">
              {property.title}
            </h3>

            <p className="mt-1 flex items-center text-sm text-gray-500">
              <MapPin className="mr-1 h-4 w-4 shrink-0" />
              {property.city}, {property.state}
            </p>

            <p className="mt-3 text-2xl font-bold text-primary-600">
              {formatPrice(property.price)}
            </p>

            <div className="mt-4 flex items-center gap-4 border-t border-gray-100 pt-3 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <Bed className="h-4 w-4" />
                {property.bedrooms} Beds
              </span>

              <span className="flex items-center gap-1">
                <Bath className="h-4 w-4" />
                {property.bathrooms} Baths
              </span>

              <span>
                {property.squareFeet.toLocaleString()} sqft
              </span>
            </div>

            <button
              type="button"
              onClick={() => onPropertyClick(property)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-primary-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-700"
            >
              <Eye className="h-4 w-4" />
              View Details
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default PropertiesMapView;
