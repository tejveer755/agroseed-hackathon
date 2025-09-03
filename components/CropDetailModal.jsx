import React from 'react';
import { Droplets, Leaf, TrendingUp, Calendar } from 'lucide-react';

const CropDetailModal = ({ crop, onClose }) => {
    if (!crop) {
        return null; // Don't render anything if no crop is selected
    }

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-8">
                    {/* ... JSX for modal content ... */}
                    {/* Replace `crop` with `crop` and `setSelectedCrop(null)` with `onClose` */}
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 text-2xl"
                    >
                        ×
                    </button>
                    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
                        <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                            <div className="p-8">
                                <div className="flex items-center justify-between mb-6">
                                    <div className="flex items-center gap-4">
                                        <span className="text-5xl">{crop.image}</span>
                                        <div>
                                            <h2 className="text-3xl font-bold text-gray-800">
                                                {crop.name}
                                            </h2>
                                            <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                                                {crop.season} Season
                                            </span>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => onClose(null)}
                                        className="text-gray-400 hover:text-gray-600 text-2xl"
                                    >
                                        ×
                                    </button>
                                </div>

                                <div className="grid md:grid-cols-2 gap-6 mb-8">
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3">
                                            <Droplets className="w-5 h-5 text-blue-500" />
                                            <span className="font-medium">Water Requirement:</span>
                                            <span className="text-gray-600">
                                                {crop.waterReq}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Leaf className="w-5 h-5 text-green-500" />
                                            <span className="font-medium">Soil Type:</span>
                                            <span className="text-gray-600">
                                                {crop.soilType}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3">
                                            <TrendingUp className="w-5 h-5 text-purple-500" />
                                            <span className="font-medium">Expected Yield:</span>
                                            <span className="text-gray-600">{crop.yield}</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Calendar className="w-5 h-5 text-orange-500" />
                                            <span className="font-medium">Duration:</span>
                                            <span className="text-gray-600">
                                                {crop.duration}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6 mb-6">
                                    <h3 className="font-bold text-lg text-gray-800 mb-4">
                                        Growing Timeline
                                    </h3>
                                    <div className="space-y-3">
                                        {[
                                            {
                                                phase: "Soil Preparation",
                                                days: "0-15 days",
                                                desc: "Prepare and test soil pH levels",
                                            },
                                            {
                                                phase: "Sowing",
                                                days: "15-20 days",
                                                desc: "Plant seeds with proper spacing",
                                            },
                                            {
                                                phase: "Growth Phase",
                                                days: "20-90 days",
                                                desc: "Regular watering and fertilization",
                                            },
                                            {
                                                phase: "Harvest",
                                                days: "90-120 days",
                                                desc: "Harvest when fully mature",
                                            },
                                        ].map((stage, idx) => (
                                            <div key={idx} className="flex items-center gap-4">
                                                <div className="bg-green-600 text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold">
                                                    {idx + 1}
                                                </div>
                                                <div className="flex-1">
                                                    <div className="font-medium text-gray-800">
                                                        {stage.phase}
                                                    </div>
                                                    <div className="text-sm text-gray-600">
                                                        {stage.days} • {stage.desc}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex gap-4">
                                    <button className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors font-medium">
                                        Find Seeds Nearby
                                    </button>
                                    <button className="flex-1 border-2 border-green-600 text-green-600 py-3 px-6 rounded-lg hover:bg-green-50 transition-colors font-medium">
                                        Get Expert Advice
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CropDetailModal;