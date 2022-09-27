const fetch = require('node-fetch')
const { exec } = require('child_process')

function parseSpecies(html, gen) {
  if (gen === 'bw') {
    const reg = new RegExp('fooinfo">(.*)<')
    return reg.exec(html)[1]
  } else if (gen === 'xy') {
    const reg = new RegExp('fooinfo">(.*)<')
    return reg.exec(html)[1]
  } else if (gen === 'sm') {
    const reg = new RegExp('fooinfo">(.*)<')
    return reg.exec(html)[1]
  } else if (gen === 'usum') {
    const reg = new RegExp('fooinfo">(.*)<')
    return reg.exec(html)[1]
  } 
}

function parseEggGroup(html, gen) {
  if (gen === 'bw') {
    const reg = new RegExp('bw/egg/.*.shtml">(.*)</a>')
    const exec = reg.exec(html)
    if (exec === null) {
      return ''
    }
    return `'${reg.exec(html)[1]}'`
  } else if (gen === 'xy') {
    const reg = new RegExp('xy/egg/.*.shtml">(.*)</a>')
    const exec = reg.exec(html)
    if (exec === null) {
      return ''
    }
    return `'${reg.exec(html)[1]}'`
  } else if (gen === 'sm' || gen === 'usum') {
    const reg = new RegExp('sm/egg/.*.shtml">(.*)</a>')
    const exec = reg.exec(html)
    if (exec === null) {
      return ''
    }
    return `'${reg.exec(html)[1]}'`
  }
}

function parsePokedex(html, gen) {
  if (gen === 'bw') {
    const html2 = html.replace(/\n/g, ' ').split('fooblack">Black</td>')[2]
    // const reg = new RegExp('fooblack">Black</td><td(.*)</td>')
    // const reg = new RegExp('fooblack">Black<\/td>(.*?)<\/tr>')
    const reg = new RegExp('<td class="fooinfo">(.*?)<\/td>')
    // console.log(html)
    // return reg.exec(html)[1]
    // console.log(reg.exec(html2).length, reg.exec(html2)[1])
    return reg.exec(html2)[1]
  } else if (gen === 'xy') {
    const html2 = html.replace(/\n/g, ' ').split('foox">X</td>')[2]
    // const reg = new RegExp('fooblack">Black</td><td(.*)</td>')
    // const reg = new RegExp('fooblack">Black<\/td>(.*?)<\/tr>')
    const reg = new RegExp('<td class="fooinfo">(.*?)<\/td>')
    // console.log(html)
    // return reg.exec(html)[1]
    // console.log(reg.exec(html2).length, reg.exec(html2)[1])
    return reg.exec(html2)[1]
  } else if (gen === 'sm') {
    const html2 = html.replace(/\n/g, ' ').split('foosun">Sun</td>')[2]
    const reg = new RegExp('<td class="fooinfo">(.*?)<\/td>')
    // return reg.exec(html)[1]
    // console.log(reg.exec(html2).length, reg.exec(html2)[1])
    return reg.exec(html2)[1].replace('&#233;', 'é')
  } else if (gen === 'usum') {
    const html2 = html.replace(/\n/g, ' ').split('foousun">Ultra Sun</td>')[2]
    const reg = new RegExp('<td class="fooinfo">(.*?)<\/td>')
    // return reg.exec(html)[1]
    // console.log(reg.exec(html2).length, reg.exec(html2)[1])
    return reg.exec(html2)[1].replace('&#233;', 'é')
  }
}

function parseStats(html, gen) {
  if (gen === 'bw') {
    const html2 = html.replace(/\n/g, ' ')
    const reg = new RegExp('Base Stats</td>(.*)')
    const html3 = reg.exec(html2)[1].split('<td align="center" class="fooinfo">')
    const stats = [
      html3[0].replace(/<\/td> /, ''),
      html3[1].replace(/<\/td> /, ''),
      html3[2].replace(/<\/td> /, ''),
      html3[3].replace(/<\/td> /, ''),
      html3[4].replace(/<\/td> /, ''),
      html3[5].replace(/<\/td> /, ''),
      html3[6].replace(/<\/td>.*/, ''),
    ]
    return `hp: ${stats[1]}, attack: ${stats[2]}, defense: ${stats[3]}, spAttack: ${stats[4]}, spDefense: ${stats[5]}, speed: ${stats[6]},`
  } else if (gen === 'xy') {
    const html2 = html.replace(/\n/g, ' ')
    const reg = new RegExp('Base Stats - Total:(.*)', 's')
    const html3 = reg.exec(html2)[1].split('<td align="center" class="fooinfo">')
    console.log(html3)
    const stats = [
      html3[0].replace(/<\/td>.*/s, ''),
      html3[1].replace(/<\/td>.*/s, ''),
      html3[2].replace(/<\/td>.*/s, ''),
      html3[3].replace(/<\/td>.*/s, ''),
      html3[4].replace(/<\/td>.*/s, ''),
      html3[5].replace(/<\/td>.*/s, ''),
      html3[6].replace(/<\/td>.*/s, ''),
    ]
    return `hp: ${stats[1]}, attack: ${stats[2]}, defense: ${stats[3]}, spAttack: ${stats[4]}, spDefense: ${stats[5]}, speed: ${stats[6]},`
  } else if (gen === 'sm' || gen === 'usum') {
    const html2 = html.replace(/\n/g, ' ')
    const reg = new RegExp('Base Stats - Total:(.*)', 's')
    const html3 = reg.exec(html2)[1].split('<td align="center" class="fooinfo">')
    console.log(html3)
    const stats = [
      html3[0].replace(/<\/td>.*/s, ''),
      html3[1].replace(/<\/td>.*/s, ''),
      html3[2].replace(/<\/td>.*/s, ''),
      html3[3].replace(/<\/td>.*/s, ''),
      html3[4].replace(/<\/td>.*/s, ''),
      html3[5].replace(/<\/td>.*/s, ''),
      html3[6].replace(/<\/td>.*/s, ''),
    ]
    return `hp: ${stats[1]}, attack: ${stats[2]}, defense: ${stats[3]}, spAttack: ${stats[4]}, spDefense: ${stats[5]}, speed: ${stats[6]},`
  }
}

function getTms(id) {
  return new Promise((res, rej) => {
    exec(`node tmlist.js ${id}`, (err, stdout, stderr) => {
      if (stdout) {
        res(stdout)
        return;
      }
      if (err) {
        console.log(`error: ${err.message}`);
        rej(stderr)
        return;
      }
      if (stderr) {
        console.log(`stderr: ${stderr}`);
        rej(stderr)
        return;
      }
    })
  })
}

function parseTypes(html, gen) {
  let out = ''
  if (gen === 'bw') {
    const reg = new RegExp('fooinfo" align="center">(.*)</td>')
    const links = reg.exec(html)[1].split('<a')
    // console.log(links)
    let typeNo = 1
    const reg2 = new RegExp('bw/(.+).shtml">')
    for (const link of links) {
      const types = reg2.exec(link)
      if (types !== null) {
        const titleCase = types[1].substr(0, 1).toUpperCase() + types[1].substr(1)
        out += `type${typeNo++}: '${titleCase}', `
      }
    }
  } else if (gen === 'xy') {
    const reg = new RegExp('<td class="cen">(.*)</td>')
    const links = reg.exec(html)[1].split('<a')
    // console.log(links)
    let typeNo = 1
    const reg2 = new RegExp('xy/(.+).shtml">')
    for (const link of links) {
      const types = reg2.exec(link)
      if (types !== null) {
        const titleCase = types[1].substr(0, 1).toUpperCase() + types[1].substr(1)
        out += `type${typeNo++}: '${titleCase}', `
      }
    }
  } else if (gen === 'sm' || gen === 'usum') {
    const reg = new RegExp('<td class="cen">(.*)</td>')
    const links = reg.exec(html)[1].split('<a')
    // console.log(links)
    let typeNo = 1
    const reg2 = new RegExp('sm/(.+).shtml">')
    for (const link of links) {
      const types = reg2.exec(link)
      if (types !== null) {
        const titleCase = types[1].substr(0, 1).toUpperCase() + types[1].substr(1)
        out += `type${typeNo++}: '${titleCase}', `
      }
    }
  }
  return out
}

async function getPrelimInfo(id, gen) {
  const genPath = (() => {
    if (gen === 'usum') return 'sm'
    return gen
  })()
  const page = await fetch(`https://serebii.net/pokedex-${genPath}/${id}.shtml`)
  const text = await page.text()
  const tms = (await getTms(id)).split('\n').slice(1).join('\n')
  const tiers = (() => {
    if (gen === 'sm' || gen === 'usum') {
      return "/* 'Ultra Cup' */"
    }
  })()
  let entry = `
  'potw-${id}': ensurePkmnBuilder({
    species: '${parseSpecies(text, gen)}', ${parseTypes(text, gen)}
    tiers: [${tiers}], shiny: 'FALSE',
    eggBase: FIXME, eggGroup: [${parseEggGroup(text, gen)}],
    levelAt: 'FIXME', levelTo: 'FIXME',
    pokedex: \`${parsePokedex(text, gen)}\`,
    ${parseStats(text, gen)}
    move: ['FIXME'],
    moveTMs: ${tms}
  }),
  `
  console.log(entry)
}

(async () => {
  const res = await (async () => {
    // node prefetch.js 650 xy
    return await getPrelimInfo(process.argv[2], process.argv[3])
  })()
})()
