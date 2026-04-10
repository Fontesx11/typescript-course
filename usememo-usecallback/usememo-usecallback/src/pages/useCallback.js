import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import React, { useCallback, useState } from "react";
const App2 = () => {
    const [count, setCount] = useState(0);
    const [value, setValue] = useState("");
    const handleClick = useCallback(() => {
        setValue("Kunal");
    }, [value, setValue]);
    return (_jsxs("div", { className: "App", children: [_jsx("button", { onClick: () => setCount(count + 1), children: "Increment Count" }), _jsxs("p", { children: ["Count: ", count] }), _jsxs("p", { children: ["Value: ", value] }), _jsx(SlowComponent, { handleClick: handleClick })] }));
};
const SlowComponent = React.memo(({ handleClick, value }) => {
    // Intentially making the component slow
    for (let i = 0; i < 1000000000; i++) { }
    return (_jsxs("div", { children: [_jsx("h1", { children: "Slow Component" }), _jsx("button", { onClick: handleClick, children: "Click Me" })] }));
});
export default App2;
//# sourceMappingURL=useCallback.js.map