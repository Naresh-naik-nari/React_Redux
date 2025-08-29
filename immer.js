const redux = require('redux');
const createStore = redux.createStore;
const produce = require('immer').produce;
const initialState={
    title: 'Sample Component',
    items: {
        item1: 'Item 1',
        item2: 'Item 2',
        item3: 'Item 3'
    }
}

const SampleAction = (item2) => {
    return{
        type: 'SAMPLE_COMPONENT',
        payload: item2
    }
}

const sampleReducer = (state = initialState, action) => {
    switch (action.type) {
        case 'SAMPLE_COMPONENT':
            // return {
            //     ...state,
            //     items: {
            //         ...state.items,
            //         item2: action.payload
            //     }
            // };
            return produce(state, (draft) => {
                draft.items.item2 = action.payload;
            });
        default:
            return state;
    }
}
const store = createStore(sampleReducer);
console.log('Initial State:', store.getState());
const unsubscribe= store.subscribe(() => {
    console.log('Updated State:', store.getState());
});
store.dispatch(SampleAction('Updated Item 2'));
unsubscribe()