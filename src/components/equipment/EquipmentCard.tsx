'use client';

import Image from 'next/image';

interface EquipmentCardProps {
  equipment: {
    id: string;
    name: string;
    description: string;
    specs: string[];
    image: string;
  };
}

const EquipmentCard = ({ equipment }: EquipmentCardProps) => {
  return (
    <div className="card h-full flex flex-col">
      {/* Image */}
      <div className="relative h-56 overflow-hidden">
        <Image
          src={equipment.image}
          alt={equipment.name}
          fill
          className="object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>
      
      {/* Content */}
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold mb-2">{equipment.name}</h3>
        <p className="text-gray-600 mb-4">{equipment.description}</p>
        
        {/* Specifications */}
        <div className="mt-auto">
          <h4 className="font-semibold text-sm text-gray-500 mb-2">SPECIFICATIONS</h4>
          <ul className="space-y-1">
            {equipment.specs.map((spec, index) => (
              <li key={index} className="text-sm flex items-center">
                <span className="w-2 h-2 rounded-full bg-primary-500 mr-2"></span>
                {spec}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default EquipmentCard;