# Assignment 6

This project was prepared for the React course assignment. I built a "Post Dashboard" using only React hooks and no external libraries, as requested.

## Project Structure

```
src/
├── api/
│   └── postsApi.js       
├── reducer/
│   └── postsReducer.js   
├── components/
│   ├── Post.jsx          
│   ├── PostList.jsx      
│   └── FilterForm.jsx    
├── App.jsx               
└── main.jsx              
```

## What I Used

- **React**: For the UI.
- **useReducer**: Since state management was mandatory, I managed loading, error, and data states here.
- **Derived State**: Because `useEffect` was forbidden for filtering, I did the filtering directly during render.
- **AbortController**: Added to cancel the fetch request if the component unmounts.

## Challenges and Solutions

### 1. State Management
**Challenge:** At first, I was going to use `useState` for everything, but the loading and error states got messy. Since `useReducer` was required, I used that instead.
**Solution:** I created a single state object `{ loading, error, posts }`. Managing everything from there with a switch-case reducer made it easier.

### 2. Search Part
**Challenge:** I was trying to put the filtered list into another state when searching, but it sometimes didn't sync up.
**Solution:** I used the derived state logic we saw in class. When the input changes, the page re-renders anyway, so I filtered it right there and showed it on screen. No need to keep extra state.

### 3. Cleanup
**Challenge:** I was getting errors in the console if I closed the page quickly while fetching.
**Solution:** I added an abort controller to the `useEffect` return part to cancel the operation.

## How to Run

Type `npm install` to install the modules, then `npm run dev` works.
