import React, { useState, useEffect } from 'react';
import { AlertCircle } from 'lucide-react';

export const LowStockAlert = () => {
    // In a real app, this would be derived from inventory state/props
    const hasLowStock = true;

    if (!hasLowStock) return null;

    return (
        <div className="mb-6 bg-deep-maroon border-l-4 border-rose-gold text-white p-4 rounded-xl shadow-md flex items-start gap-3 animate-[fadeIn_0.5s_ease-out]">
            <AlertCircle className="h-6 w-6 text-rose-gold flex-shrink-0 mt-0.5" />
            <div>
                <h4 className="font-bold font-heading text-lg">Low Stock Alert</h4>
                <p className="text-sm text-white/90 mt-1">
                    Inventory items in <strong>Thane Branch (3 items)</strong> have fallen below the critical threshold. Please review the inventory tab.
                </p>
            </div>
        </div>
    );
};
