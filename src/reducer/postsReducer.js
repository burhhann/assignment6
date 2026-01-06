export const initialState = {
    loading: false,
    error: null,
    posts: []
};

export const ACTION_TYPES = {
    FETCH_START: 'FETCH_START',
    FETCH_SUCCESS: 'FETCH_SUCCESS',
    FETCH_ERROR: 'FETCH_ERROR',
};

export const postsReducer = (state, action) => {
    switch (action.type) {
        case ACTION_TYPES.FETCH_START:
            return {
                ...state,
                loading: true,
                error: null,
                posts: []
            };

        case ACTION_TYPES.FETCH_SUCCESS:
            return {
                ...state,
                loading: false,
                posts: action.payload,
                error: null
            };

        case ACTION_TYPES.FETCH_ERROR:
            return {
                ...state,
                loading: false,
                error: action.payload,
                posts: []
            };

        default:
            return state;
    }
};
