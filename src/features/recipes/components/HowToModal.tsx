interface VideoModalProps {
    description: string
    onClose: () => void
}

export default function HowToModal({ description, onClose }: VideoModalProps) {
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg w-11/12 md:w-2/3 lg:w-1/2 p-6 relative">
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-xl font-bold"
                >
                    ✕
                </button>
                <h3 className="text-xl font-bold mb-4">How To Make</h3>
                <p className="text-gray-700 whitespace-pre-line">
                    {description}
                </p>
            </div>
        </div>
    )
}
