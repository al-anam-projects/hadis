import { StyleSheet } from "react-native";


const styles = StyleSheet.create(
    {

        head_cont:{

            flexDirection:"row",
            alignItems:"center",
            justifyContent:"space-between",
            marginLeft:10,
            marginTop:10,
            marginRight:10,
            paddingBottom:10
           

        },

       
        infinity:{

            color:"#4f6be7",
            borderColor:"#5c6579",
            backgroundColor:"#142553",
            borderWidth:1,
            borderRadius:10,
            paddingVertical:3,
            paddingHorizontal:10,
            fontSize:20
        },

        title:{

            color:"#faf9f9",
            textAlign:"center",
            fontSize:18,
            fontWeight:700,
            
        },

        sub:{

             color:"#b6a2a2",
            textAlign:"center",
            fontSize:12,
            fontWeight:400,
        },

        settings:{
              
            color:"#d7dbec",
           
            paddingVertical:3,
            paddingHorizontal:10,
            fontSize:20

        },


        
        // ------------------- tablet -----------------------

         head_cont_tablet: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginLeft: 10,
    marginTop: 10,
    marginRight: 10,
    paddingBottom: 10
},

infinity_tablet: {
    color: "#4f6be7",
    borderColor: "#5c6579",
    backgroundColor: "#142553",
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: 3,
    paddingHorizontal: 10,
    fontSize: 60
},

title_tablet: {
    color: "#faf9f9",
    textAlign: "center",
    fontSize: 50,
    fontWeight: 700,
},

sub_tablet: {
    color: "#b6a2a2",
    textAlign: "center",
    fontSize: 20,
    fontWeight: 400,
},

settings_tablet: {
    color: "#d7dbec",
    paddingVertical: 3,
    paddingHorizontal: 10,
    fontSize: 50
},



    }
)


export default styles