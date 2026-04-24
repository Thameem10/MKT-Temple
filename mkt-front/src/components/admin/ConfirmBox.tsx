import toast from "react-hot-toast";

const confirmToast = (message: string, onConfirm: () => void) => {
    toast(
        (t) => (
            <div>
                <p>{message}</p>
                <div className="flex gap-2 mt-2">
                    <button
                        onClick={() => {
                            toast.dismiss(t.id);
                            onConfirm();
                        }}
                        className="bg-maroon text-white px-3 py-1 rounded"
                    >
                        Yes
                    </button>
                    <button
                        onClick={() => toast.dismiss(t.id)}
                        className="bg-gray-500 text-white px-3 py-1 rounded"
                    >
                        No
                    </button>
                </div>
            </div>
        ),
        {
            duration: 5000,
            position: "top-center",
        }
    );
};

export default confirmToast;