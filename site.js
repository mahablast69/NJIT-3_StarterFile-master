const app = Vue.createApp({

created() {
	fetch("movies.json")
	.then(r => r.json())
	.then(data => {
		this.movies = data
	})
},

data() {
	return {
		title: "IMDB Movie Gallery",
		owner: "Mehmet Yigit",
		github: "https://github.com/johndoe/doe-P3",
		movies: []
	}
},

methods: {

	like(index) {
		this.movies[index].likes++
	},

	dislike(index) {
		this.movies[index].dislikes++
	},

	posterClick(index) {
		let m = this.movies[index]
		m.posterindex++

		if (m.posterindex >= m.posters.length) {
			m.posterindex = 0
		}
	},

	timeText(min) {
		let h = Math.floor(min / 60)
		let m = min % 60
		return `${h}h ${m}m`
	},

	makeTextDate(date) {
		let months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]
		return `${months[date[1]-1]} ${date[2]}, ${date[0]}`
	}

}

})

app.mount("#vue_app")