import {createComparison, defaultRules} from "../lib/compare.js";

export function initFiltering(elements, indexes) {

    Object.keys(indexes).forEach((elementName) => {
        elements[elementName].append(
            ...Object.values(indexes[elementName]).map(name => {
                const option = document.createElement('option');
                option.value = name;
                option.textContent = name;
                return option;
            })
        );
    });

    return (data, state, action) => {

        if (action && action.name === 'clear') {
            const fieldName = action.dataset.field;
            const input = action.parentElement.querySelector(`[name="${fieldName}"]`);

            if (input) {
                input.value = '';
            }

            if (fieldName in state) {
                state[fieldName] = '';
            }
        }

        const compare = createComparison(defaultRules);

        const normalizedState = {...state};

        if ('totalFrom' in normalizedState || 'totalTo' in normalizedState) {
            const from = normalizedState.totalFrom !== '' && normalizedState.totalFrom !== undefined
                ? Number(normalizedState.totalFrom)
                : undefined;
            const to = normalizedState.totalTo !== '' && normalizedState.totalTo !== undefined
                ? Number(normalizedState.totalTo)
                : undefined;

            normalizedState.total = [from, to];

            delete normalizedState.totalFrom;
            delete normalizedState.totalTo;
        }

        return data.filter(row => compare(row, normalizedState));
    };
}