import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Keyboard } from 'react-native';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
    const  [peso, setPeso] = useState<string>("");
    const  [altura, setAltura] = useState<string>("");
    const  [imc, setIMC] = useState<Number | null>(null);
    const  [classificacao, setClassificacao] = useState<string | null>(null);
    const  [erro, setErro] = useState("");

    function ErrorAlerta(){
        if(peso == "" || altura == ""){
            setErro("Preencha os Campos!");
            return false;
        }

        const pesoNumero = parseFloat(peso);
        const alturaNumero = parseFloat(altura);

        if(isNaN(pesoNumero) || isNaN(alturaNumero)){
            setErro("Digite apenas números!");
            return false;
        }

        if(pesoNumero <= 0){
            setErro("Deve ser maior que zero");
            return false;
        }

        setErro("");
        return true;
    }

    function calculoIMC(){
        Keyboard.dismiss();
        if(!ErrorAlerta()){
            return;
        }

        let imcCalculo = parseFloat(peso) / (parseFloat(altura) * parseFloat(altura));
        setIMC(imcCalculo)

        if(imcCalculo < 18.5){
            setClassificacao("Abaixo do Peso!");
        }else if(imcCalculo < 25){
            setClassificacao("Peso Normal!");
        }else if(imcCalculo < 30){
            setClassificacao("Sobrepeso!");
        }else{
            setClassificacao("Obeso!");
        }
    }

    return (
        <View style={styles.container}>
            <View style={styles.containerLogo}>
                <Image style={styles.logo} source={require('./assets/logo-app-imc.png')} />
            </View>

            <View style={styles.form}>
                {erro !== "" && (
                    <Text style = {styles.alerta}>{erro}</Text>
                )}
                
                <Text style={styles.label}>Altura</Text>
                <TextInput style={styles.campo} onChangeText={setAltura}></TextInput>

                <Text style={styles.label}>Peso</Text>
                <TextInput style={styles.campo} onChangeText={setPeso}></TextInput>

                <TouchableOpacity style={styles.btn} onPress={calculoIMC}>
                    <Text style={styles.btntext}>Calcular</Text>
                </TouchableOpacity>

                {imc != null &&(
                <View style={styles.resultado}>
                    <Text style={styles.labelResultado}>Seu IMC é: </Text>
                    <Text style={styles.resultadoIMC}>{imc?.toFixed(1)}</Text>
                    <Text style={styles.labelResultado}>Classificação </Text>
                    <Text style={styles.classificacaoIMC}>{classificacao}</Text>
                </View>
                )}
                
            </View>
            <StatusBar style="auto" />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#06C',
    },
    containerLogo: {
        height: 150,
        alignItems: 'center',
        justifyContent: 'center'
    },
    logo: {
        width: 170,
        height: 60
    },
    form: {
        backgroundColor: '#FFF',
        padding: 30,
        height: '100%',
        borderTopEndRadius: 30,
        borderTopStartRadius: 30
    },
    campo: {
        backgroundColor: '#DDD',
        width: '100%',
        height: 70,
        marginBottom: 20,
        padding: 20,
        borderRadius: 10,
        fontSize: 20
    },
    label: {
        marginBottom: 10,
        fontSize: 22
    },
    btn: {
        backgroundColor: '#F90',
        width: '100%',
        padding: 10,
        borderRadius: 10,
        marginBottom: 50,
        height: 70,
        justifyContent: 'center'
    },
    btntext: {
        textAlign: 'center',
        fontSize: 22,
        color: '#FFF',
    },

    resultado:{
        backgroundColor: "#EEE",
        padding: 20, 
        borderRadius: 20,
    },

    labelResultado:{
        textAlign: "center",
        fontWeight: 800,
        marginBottom: 10, 
        fontSize: 18
    },

    resultadoIMC:{
        backgroundColor: "white",
        padding: 10,
        borderRadius: 20,
        textAlign: "center",
        fontSize: 22,
        marginBottom: 10
    },

     classificacaoIMC:{
        backgroundColor: "red",
        color: "white",
        padding: 10,
        borderRadius: 20,
        textAlign: "center",
        fontSize: 22,
        marginBottom: 10
    },

    alerta:{
        color: "white",
        backgroundColor: "red",
        alignItems: "center",
        fontSize: 20,
        textAlign: "center",
        borderRadius: 20,
        marginBottom: 20
    }

});
