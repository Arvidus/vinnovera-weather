export default function saveSearchTabs(state = [], action) {
    switch (action.type) {
        case 'ADD_TAB':
            return state.concat([action.object]);
        case 'CLOSE_TAB':
            let newState = [...state];
            newState.splice(action.index, 1);
            return newState;
        default:
            return state
    }
}