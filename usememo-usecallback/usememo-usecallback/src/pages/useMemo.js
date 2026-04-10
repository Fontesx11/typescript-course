import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useState } from "react";
function App1() {
    const [count, setCount] = useState(0);
    const [dependentCount, setDependentCount] = useState(10);
    function calculate() {
        let result = 0;
        for (let i = 0; i < 1000000000; i++) {
            result += i;
        }
        return console.log(`a conta esta em ${dependentCount}`);
    }
    const value = useMemo(calculate, [dependentCount]);
    return (_jsxs("div", { className: "App", children: [_jsx("button", { onClick: () => setCount(count + 1), children: "Increment Count" }), _jsxs("p", { children: ["Count: ", count] }), _jsx("button", { onClick: () => setDependentCount(dependentCount + 1), children: "Increment Dependent Count" }), _jsxs("p", { children: ["Dependent Count: ", dependentCount] })] }));
}
export default App1;
//# sourceMappingURL=useMemo.js.map