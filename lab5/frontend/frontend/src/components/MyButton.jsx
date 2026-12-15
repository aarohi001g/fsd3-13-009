import { useState } from 'react'

const MyButton = () => {
    const [count, setcount] = useState(10);

    // it returns two things
    // variable and a function

    const handleClick = () => {
        setcount(count + 1);
        // alert("button clicked");
        console.log("Count:", count);
    };

    // Decrement function
    const handleDecrement = () => {
        setcount(count - 1);
        console.log("Count:", count);
    };

    return (
        <>
            <h2>Button Clicked {count} times</h2>

            <button
                onClick={handleClick}
                type="button"
                className="cursor-pointer rounded-lg bg-blue-500 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-blue-600 focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:outline-none active:bg-blue-700"
            >
                INCREMENT Click
            </button>

            <button
                onClick={handleDecrement}
                type="button"
                className="ml-3 cursor-pointer rounded-lg bg-red-500 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-red-600"
            >
                DECREMENT Click
            </button>
        </>
    );
};

export default MyButton;