const names={tian:'田字格训练',trap:'梯形格训练',kai:'楷书快写'};
Page({data:{name:'',failed:false},onLoad(q){this.setData({name:names[q.course]||names.tian})},failed(){this.setData({failed:true})},retry(){this.setData({failed:false})}})
