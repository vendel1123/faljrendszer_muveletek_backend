const http = require('http')
const fs = require('fs')


const host = '127.0.0.1'
const port = 7000

const server = http.createServer((req, res)=> {
    switch(true)    {
        //alap endpoint
        case req.url === '/' && req.method === 'GET':
            res.setHeader('content_type', 'application/json; cahrset:utf-8');
            res.writeHead(200);
            res.end(JSON.stringify({message: 'Hello'}));
            break;
        //összes színész lekérdezése
        case req.url === '/actors' && req.method==='GET':
            fs.readFile('./actors.json', (err, file)=>{
                if(err){
                    res.setHeader('content_type', 'application/json; cahrset:utf-8');
                    res.writeHead(500);
                    res.end(JSON.stringify({error: 'Szerver hiba a fálj olvasásakor!'}));
                    return;
                }
                res.setHeader('content_type', 'application/json; cahrset:utf-8');
                res.writeHead(200)
                res.end(file)
            });

            break;

        case req.url === '/actors' && req.method==='POST':
                let body='';

                req.on('data', (chunk)=>{
                    body += chunk.toString();
                });

                req.on('end', ()=>{
                    const newActor = JSON.parse(body)

                    fs.readFile('./actors.json', (err, file) => {
                        if(err){
                            res.setHeader('content-type', 'application/json; charset=utf-8')
                            res.statusCode= 500;
                            res.end(JSON.stringify({ error: 'Szerver hiba fálj olvasásakor!'}));
                            return;
                        }
                        const actors = JSON.parse(file)

                        let maxID= 0;
                        for (const actor of actors) {
                            if(actor.id > maxID){
                                maxID = actor.id
                            }
                        }

                        newActor.id= maxID+1;
                        actors.push(newActor)

                        fs.writeFile('/actor.json', JSON.stringify ( actors, null, 2) ,()=> 
                            {
                                res.setHeader('content-type', 'application/json; charset=utf-8')
                                res.statusCode=201;

                            res.end(JSON.stringify(newActor))
                        })
                    })
                })

            break;

        default:
            res.setHeader('content-type', 'application/json; charset:utf-8');
            res.writeHead(404)
            res.end(JSON.stringify({error: '404 - nem található!'}))
    }
})

server.listen(port, host, ()=>{
    console.log(`A szerverünk fut: http://${host}:${port}`);
})
