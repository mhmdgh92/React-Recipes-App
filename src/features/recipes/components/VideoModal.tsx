interface VideoModalProps {
    video: string
    onClose: () => void
}

export default function VideoModal({ video, onClose }: VideoModalProps) {
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg w-11/12 md:w-2/3 lg:w-1/2 p-6 relative">
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-xl font-bold"
                >
                    ✕
                </button>
                <h3 className="text-xl font-bold mb-4">Video Guide</h3>
                <div className="aspect-w-16 aspect-h-9">
                    <iframe
                        src={video}
                        title="Recipe Video"
                        className="w-full h-84 md:h-96 rounded-lg"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>
            </div>
        </div>
    )
}
