import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 25,
    paddingTop: 60,
  
    alignItems: 'center', 
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#000000',
    marginBottom: 30,
    width: '60%',      
    textAlign: 'center',
  },
  inputGroup: {
    marginBottom: 20,
    width: '60%',     
  },
  label: {
    fontSize: 20,
    color: '#666',
    marginBottom: 10,
    fontWeight: '500',
    textAlign: 'center', 
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    textAlign: 'center', 
  },
  buttonSave: {
    backgroundColor: '#000000',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
    elevation: 2,
    width: '60%',   
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  buttonCancel: {
    marginTop: 15,
    padding: 10,
    alignItems: 'center',
    width: '60%',
  },
  cancelText: {
    color: '#888',
    fontSize: 16,
  },
});
