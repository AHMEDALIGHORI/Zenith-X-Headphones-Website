export default function Loading() {
    return (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center bg-[#050505]">
            <div className="relative">
                <div className="w-16 h-16 rounded-full border-2 border-white/5 border-t-[#c9a87c] animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                </div>
            </div>
        </div>
    );
}
