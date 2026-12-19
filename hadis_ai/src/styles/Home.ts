import { StyleSheet } from "react-native";


const styles = StyleSheet.create({

    
  top_bar: {
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 20,
    paddingBottom: 10
  },

  top_title: {
    fontSize: 18,
    color: "#ffffff",
    fontWeight: 700
  },

  top_sub: {
    fontSize: 11,
    color: "#caafaf",
    fontWeight: 400
  },

mic: {
  
  fontSize: 130,
  width:150,
  height:150,
  textAlign:'center',
  color: "#b4bbc9",
  borderColor: "#0e2a79",
  borderWidth: 2,
  backgroundColor: "#1f073d",
  borderRadius: 100,

  // Shadow
  shadowColor: "#0f5ba1",
  shadowOffset: {
    width: 0,
    height: 1,
  },
  shadowOpacity: 0.8,
  shadowRadius: 5,
  elevation: 5,
},

mic_outer:{

marginTop:20,
flexDirection:"column",
alignItems:"center",
justifyContent:"center",
  width:160,
  height:160,
 borderColor: "#7092f1",
  borderWidth: 2,
  padding:3,
  backgroundColor: "#1f073d",
  borderRadius: 100,

  // Outer shadow / glow
  shadowColor: "#2864e7",
  shadowOffset: {
    width: 0,
    height: 0
  },
  shadowOpacity: 1,
  shadowRadius: 20,

  // Android shadow
  elevation: 15,
}
,
  mic_text: {
    fontSize: 16,
    color: "#e7cfcf",
    marginTop: 20,
    fontWeight: 700
  },

  mic_sub: {
    fontSize: 12,
    color: "#aa9999",
    marginTop: 10,
    fontWeight: 700
  },


  user_area:{

    marginTop:20,
    marginLeft:30,
    width:300,
    height:70,
    borderColor:"#131194",
    backgroundColor:"#000000",
    borderWidth:1,
    borderRadius:10
  },

  user_head:{

    flexDirection:"row",
    alignItems:"center",
    gap:5
   

  },

  user_head_text:{

    color:"#7ff016",
    fontSize:10,
    paddingBottom:5

  },

  user_head_sub_text:{
 
    color:"#7ff016",
    fontSize:10,
  

  },

  user_head_icon:{
    color:"#8bd11b"


  },

  
  hadis_area:{

    marginTop:20,
    marginLeft:30,
    width:300,
    height:100,
    borderColor:"#131194",
    backgroundColor:"#000000",
    borderWidth:1,
    borderRadius:10
  },

  hadis_head:{

    flexDirection:"row",
    alignItems:"center",
    gap:5
   

  },

  hadis_head_text:{

    color:"#7ff016",
    fontSize:10

  },

  hadis_head_icon:{
    color:"#8bd11b"


  },

    hadis_head_sub_text:{
 
    color:"#7ff016",
    fontSize:10,
  

  },






    // --------- tablet ---------------

       top_bar_tablet:{

        flexDirection:"column",
        alignItems:"center",
        justifyContent:"center",
        paddingTop:40,
        paddingBottom:10

    },

    top_title_tablet:{

        fontSize:40,
        color:"#ffffff",
        fontWeight:700
    },
    top_sub_tablet:{
       
        
        fontSize:18,
        color:"#caafaf",
        fontWeight:400
    },

    mic_tablet: {
  fontSize: 200,
  width: 250,
  height: 250,
  textAlign: "center",
  color: "#b4bbc9",
  borderColor: "#0e2a79",
  borderWidth: 3,
  backgroundColor: "#1f073d",
  borderRadius: 150,
  shadowColor: "#0f5ba1",
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.8,
  shadowRadius: 8,
  elevation: 8,
},

mic_outer_tablet: {
  marginTop: 25,
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  width: 275,
  height: 275,
  borderColor: "#7092f1",
  borderWidth: 3,
  padding: 5,
  backgroundColor: "#1f073d",
  borderRadius: 150,
  shadowColor: "#2864e7",
  shadowOffset: { width: 0, height: 0 },
  shadowOpacity: 1,
  shadowRadius: 25,
  elevation: 20,
},

mic_text_tablet: {
  fontSize: 22,
  color: "#e7cfcf",
  marginTop: 25,
  fontWeight: 700
},

mic_sub_tablet: {
  fontSize: 16,
  color: "#aa9999",
  marginTop: 12,
  fontWeight: 700
},

user_area_tablet: {
  marginTop: 30,
  marginLeft: 65,
  width: 700,
  height: 100,
  borderColor: "#131194",
  backgroundColor: "#000000",
  borderWidth: 2,
  borderRadius: 15
},

user_head_tablet: {
  flexDirection: "row",
  alignItems: "center",
  gap: 8
},

user_head_text_tablet: {
  color: "#7ff016",
  fontSize: 14
},

  user_head_sub_text_tablet:{
 
    color:"#7ff016",
    fontSize:10,
  

  },

user_head_icon_tablet: {
  color: "#8bd11b",
  fontSize: 20
},

hadis_area_tablet: {
  marginTop: 30,
  marginLeft: 65,
  width: 700,
  height: 160,
  borderColor: "#131194",
  backgroundColor: "#000000",
  borderWidth: 2,
  borderRadius: 15
},

hadis_head_tablet: {
  flexDirection: "row",
  alignItems: "center",
  gap: 8
},

hadis_head_text_tablet: {
  color: "#7ff016",
  fontSize: 14
},

hadis_head_icon_tablet: {
  color: "#8bd11b",
  fontSize: 20
},

 hadis_head_sub_text_tablet:{
 
    color:"#7ff016",
    fontSize:10,
  

  },


    
})


export default styles