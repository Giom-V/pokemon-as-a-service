import { Component, OnInit } from '@angular/core';
import { LinksService } from 'src/app/links.service';

@Component({
  selector: 'app-page-about',
  templateUrl: './page-about.component.html',
  styleUrls: ['./page-about.component.css']
})
export class PageAboutComponent implements OnInit {
  mailing: {
    url: string
  } = {
    url: '#'
  }
  guide: {
    url: string
  } = {
    url: '#'
  }
  contact: {
    email: string
    label: string
    chatmisc: string
    chatraid: string
  } = {
    email: '#',
    label: '#',
    chatmisc: '#',
    chatraid: '#',
  }
  bugs: {
    url: string
    label: string
  } = {
    url: '#',
    label: '#'
  }

  constructor(private links: LinksService) { }

  async ngOnInit() {
    await this.links.init()
    this.mailing = this.links.mailing!
    this.guide = this.links.guide!
    this.contact = this.links.contact!
    this.bugs = this.links.bugs!
  }
}
