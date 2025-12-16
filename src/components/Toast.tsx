// in App.tsx or a separate file
import Toast, { BaseToast } from 'react-native-toast-message';

export const toastConfig = {
  customSuccess: ({ text1, text2, ...rest }: any) => (
    <BaseToast
      {...rest}
      style={{ borderLeftColor: 'transparent', backgroundColor: '#0f172a', borderRadius: 10, marginHorizontal: 10 }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={{ fontSize: 16, fontWeight: 'bold', color: '#fff' }}
      text2Style={{ fontSize: 14, color: '#fff' }}
      text1={text1}
      text2={text2}
      trailingIcon={null} 
    />
  ),
  customError: ({ text1, text2, ...rest }: any) => (
    <BaseToast
      {...rest}
      style={{ borderLeftColor: 'transparent', backgroundColor: '#ef4444', borderRadius: 10, marginHorizontal: 10 }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
      text1Style={{ fontSize: 16, fontWeight: 'bold', color: '#fff' }}
      text2Style={{ fontSize: 14, color: '#fff' }}
      text1={text1}
      text2={text2}
      trailingIcon={null}
    />
  ),
};
