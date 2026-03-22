import auth from '@react-native-firebase/auth';

export const signUp = (email: string, password: string) =>
  auth().createUserWithEmailAndPassword(email, password);

export const logIn = (email: string, password: string) =>
  auth().signInWithEmailAndPassword(email, password);

export const logOut = () => auth().signOut();

export const forgotPassword = (email: string) =>
  auth().sendPasswordResetEmail(email);

export const listenAuthState = (cb: (user: any) => void) =>
  auth().onAuthStateChanged(cb);