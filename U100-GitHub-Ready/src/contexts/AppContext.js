import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Initial state
const initialState = {
  user: null,
  isAuthenticated: false,
  language: 'en',
  theme: 'light',
  projects: [],
  portfolio: [],
  marketData: {},
  notifications: [],
  loading: false,
  error: null,
  isMobile: window.innerWidth <= 768,
  sidebarOpen: false,
  modals: {
    login: false,
    investment: false,
    aiAnalysis: false,
    vcMatching: false,
    demoDayRegistration: false
  }
};

// Action types
export const actionTypes = {
  SET_USER: 'SET_USER',
  SET_AUTHENTICATED: 'SET_AUTHENTICATED',
  SET_LANGUAGE: 'SET_LANGUAGE',
  SET_THEME: 'SET_THEME',
  SET_PROJECTS: 'SET_PROJECTS',
  SET_PORTFOLIO: 'SET_PORTFOLIO',
  SET_MARKET_DATA: 'SET_MARKET_DATA',
  ADD_NOTIFICATION: 'ADD_NOTIFICATION',
  REMOVE_NOTIFICATION: 'REMOVE_NOTIFICATION',
  SET_LOADING: 'SET_LOADING',
  SET_ERROR: 'SET_ERROR',
  SET_IS_MOBILE: 'SET_IS_MOBILE',
  SET_SIDEBAR_OPEN: 'SET_SIDEBAR_OPEN',
  TOGGLE_MODAL: 'TOGGLE_MODAL',
  RESET_STATE: 'RESET_STATE'
};

// Reducer
const appReducer = (state, action) => {
  switch (action.type) {
    case actionTypes.SET_USER:
      return { ...state, user: action.payload };
    case actionTypes.SET_AUTHENTICATED:
      return { ...state, isAuthenticated: action.payload };
    case actionTypes.SET_LANGUAGE:
      return { ...state, language: action.payload };
    case actionTypes.SET_THEME:
      return { ...state, theme: action.payload };
    case actionTypes.SET_PROJECTS:
      return { ...state, projects: action.payload };
    case actionTypes.SET_PORTFOLIO:
      return { ...state, portfolio: action.payload };
    case actionTypes.SET_MARKET_DATA:
      return { ...state, marketData: action.payload };
    case actionTypes.ADD_NOTIFICATION:
      return { 
        ...state, 
        notifications: [...state.notifications, action.payload] 
      };
    case actionTypes.REMOVE_NOTIFICATION:
      return { 
        ...state, 
        notifications: state.notifications.filter(n => n.id !== action.payload) 
      };
    case actionTypes.SET_LOADING:
      return { ...state, loading: action.payload };
    case actionTypes.SET_ERROR:
      return { ...state, error: action.payload };
    case actionTypes.SET_IS_MOBILE:
      return { ...state, isMobile: action.payload };
    case actionTypes.SET_SIDEBAR_OPEN:
      return { ...state, sidebarOpen: action.payload };
    case actionTypes.TOGGLE_MODAL:
      return { 
        ...state, 
        modals: { 
          ...state.modals, 
          [action.payload.modal]: action.payload.isOpen 
        } 
      };
    case actionTypes.RESET_STATE:
      return initialState;
    default:
      return state;
  }
};

// Context
const AppContext = createContext();

// Provider component
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Handle window resize
  useEffect(() => {
    const handleResize = () => {
      dispatch({
        type: actionTypes.SET_IS_MOBILE,
        payload: window.innerWidth <= 768
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Action creators
  const actions = {
    setUser: (user) => dispatch({ type: actionTypes.SET_USER, payload: user }),
    setAuthenticated: (isAuth) => dispatch({ type: actionTypes.SET_AUTHENTICATED, payload: isAuth }),
    setLanguage: (lang) => dispatch({ type: actionTypes.SET_LANGUAGE, payload: lang }),
    setTheme: (theme) => dispatch({ type: actionTypes.SET_THEME, payload: theme }),
    setProjects: (projects) => dispatch({ type: actionTypes.SET_PROJECTS, payload: projects }),
    setPortfolio: (portfolio) => dispatch({ type: actionTypes.SET_PORTFOLIO, payload: portfolio }),
    setMarketData: (data) => dispatch({ type: actionTypes.SET_MARKET_DATA, payload: data }),
    addNotification: (notification) => dispatch({ 
      type: actionTypes.ADD_NOTIFICATION, 
      payload: { ...notification, id: Date.now() } 
    }),
    removeNotification: (id) => dispatch({ type: actionTypes.REMOVE_NOTIFICATION, payload: id }),
    setLoading: (loading) => dispatch({ type: actionTypes.SET_LOADING, payload: loading }),
    setError: (error) => dispatch({ type: actionTypes.SET_ERROR, payload: error }),
    setSidebarOpen: (isOpen) => dispatch({ type: actionTypes.SET_SIDEBAR_OPEN, payload: isOpen }),
    toggleModal: (modal, isOpen) => dispatch({ 
      type: actionTypes.TOGGLE_MODAL, 
      payload: { modal, isOpen } 
    }),
    resetState: () => dispatch({ type: actionTypes.RESET_STATE })
  };

  return (
    <AppContext.Provider value={{ state, actions }}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export default AppContext;
