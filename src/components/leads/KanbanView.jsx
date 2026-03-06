import React, { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { Calendar, User, IndianRupee } from 'lucide-react';

const COLUMNS = [
    'New Inquiry',
    'Property Visit',
    'Food Tasting',
    'Advance Paid',
    'Converted'
];

export const KanbanView = ({ leads, onStatusChange }) => {

    // Group leads by status
    const leadsByStatus = COLUMNS.reduce((acc, col) => {
        acc[col] = leads.filter(lead => lead.status === col);
        return acc;
    }, {});

    const handleDragEnd = (result) => {
        const { destination, source, draggableId } = result;

        if (!destination) return;

        // If dropped in the same column at the same position, do nothing
        if (
            destination.droppableId === source.droppableId &&
            destination.index === source.index
        ) return;

        // Call parent handler to update state and DB
        onStatusChange(draggableId, destination.droppableId);
    };

    return (
        <div className="w-full h-full overflow-x-auto pb-4">
            <DragDropContext onDragEnd={handleDragEnd}>
                <div className="flex gap-6 min-w-max h-full items-start pb-6">
                    {COLUMNS.map((colName) => (
                        <div key={colName} className="w-80 flex flex-col h-[calc(100vh-280px)] bg-white rounded-[2rem] border border-rich-gold/10 flex-shrink-0 shadow-2xl shadow-deep-brown/[0.03] overflow-hidden">

                            {/* Column Header */}
                            <div className="p-5 border-b border-rich-gold/5 flex justify-between items-center bg-ivory/50">
                                <h3 className="font-heading font-bold text-deep-brown text-sm tracking-tight">{colName}</h3>
                                <span className="text-[10px] font-bold bg-white text-deep-brown/40 border border-rich-gold/10 px-2.5 py-1 rounded-full shadow-sm">
                                    {leadsByStatus[colName]?.length || 0}
                                </span>
                            </div>

                            {/* Droppable Area */}
                            <Droppable droppableId={colName}>
                                {(provided, snapshot) => (
                                    <div
                                        ref={provided.innerRef}
                                        {...provided.droppableProps}
                                        className={`flex-1 p-4 overflow-y-auto transition-colors custom-scrollbar ${snapshot.isDraggingOver ? 'bg-ivory' : ''}`}
                                    >
                                        {leadsByStatus[colName].map((lead, index) => (
                                            <Draggable key={lead.id} draggableId={lead.id} index={index}>
                                                {(provided, snapshot) => (
                                                    <div
                                                        ref={provided.innerRef}
                                                        {...provided.draggableProps}
                                                        {...provided.dragHandleProps}
                                                        className={`p-5 mb-4 bg-white rounded-[1.5rem] border ${snapshot.isDragging ? 'shadow-2xl border-rich-gold ring-4 ring-rich-gold/5' : 'border-rich-gold/5'} transition-all hover:border-rich-gold/20 hover:shadow-xl hover:shadow-deep-brown/[0.04] cursor-grab active:cursor-grabbing group relative`}
                                                    >
                                                        {/* Payment Badge */}
                                                        {(lead.status === 'Advance Paid' || localStorage.getItem('paymentStatus') === 'completed') && (
                                                            <div className="absolute -top-3 -right-2 bg-green-500 text-white text-[8px] font-bold uppercase tracking-widest px-2 py-1 rounded-full shadow-md flex items-center gap-1">
                                                                <IndianRupee className="w-2.5 h-2.5" /> PAYMENT VERIFIED
                                                            </div>
                                                        )}
                                                        <div className="mb-3">
                                                            <h4 className="font-heading font-bold text-deep-brown text-sm line-clamp-1 group-hover:text-rich-gold transition-colors">{lead.name}</h4>
                                                        </div>

                                                        <div className="space-y-3 mt-4">
                                                            <div className="flex items-center text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                                                                <Calendar className="w-3.5 h-3.5 mr-2 text-rich-gold/40" />
                                                                {lead.date ? new Date(lead.date).toLocaleDateString() : 'TBD'}
                                                            </div>
                                                            <div className="flex justify-between items-center bg-ivory/30 p-2.5 rounded-xl border border-rich-gold/5">
                                                                <div className="flex items-center text-[10px] font-bold text-deep-brown/60 uppercase tracking-widest">
                                                                    <User className="w-3.5 h-3.5 mr-2 text-rich-gold/40" />
                                                                    {lead.guest_count || 0} pax
                                                                </div>
                                                                {lead.budget && (
                                                                    <div className="flex items-center text-[10px] font-bold text-emerald-600">
                                                                        <IndianRupee className="w-3 h-3 mr-0.5" />
                                                                        {(lead.budget / 100000).toFixed(1)}L
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>

                                                        {/* Explicit Approve Button */}
                                                        {colName !== 'Converted' && colName !== 'Approved' && (
                                                            <button
                                                                onClick={() => onStatusChange(lead.id, 'Approved')}
                                                                disabled={!(lead.status === 'Advance Paid' || localStorage.getItem('paymentStatus') === 'completed')}
                                                                className="mt-4 w-full py-2.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all disabled:opacity-50 disabled:bg-gray-100 disabled:text-gray-400 bg-rich-gold/10 text-deep-brown hover:bg-rich-gold hover:text-white border border-rich-gold/20"
                                                            >
                                                                Approve Lead
                                                            </button>
                                                        )}
                                                    </div>
                                                )}
                                            </Draggable>
                                        ))}
                                        {provided.placeholder}
                                    </div>
                                )}
                            </Droppable>

                        </div>
                    ))}
                </div>
            </DragDropContext>
        </div>
    );
};
