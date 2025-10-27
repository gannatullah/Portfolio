import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MyProjects } from '../interfaces/my-projects';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
  proj: MyProjects[] = [
    {
      title: 'PetPal',
      description: 'A web-based platform dedicated to pet care services and products. The website allows users to browse pet supplies, book grooming or veterinary appointments, and access pet care tips and articles. It includes user authentication, product management, appointment scheduling, and an admin dashboard for managing services and users. The site is built with a responsive design for seamless use on all devices and integrates secure payment and notification systems for convenience',
      img: 'cat.jpg',  
      fullImg: 'petpal.png'      
    },
    {
      title: 'Aphrodite',
      description: 'An e-commerce web application specialized in fashion accessories such as jewelry, bags, watches, and sunglasses. The platform allows users to browse and filter products by category, brand, price range, and material. It includes features like user registration, product search, wishlist, shopping cart, and secure online payment integration. An admin panel enables product management, inventory tracking, and order processing. The website is fully responsive and optimized for smooth performance across all devices',
      img: 'acc.jpg',
      fullImg: 'aphrodite.png'
    },
    {
      title: 'Clueless',
      description: 'An e-commerce web application designed for online clothing retail. The platform allows users to browse, search, and filter products by category, size, color, and price. It features user authentication, product management, shopping cart functionality, secure payment integration, and an admin dashboard for inventory control. Built with a responsive UI to ensure seamless performance across desktop and mobile devices',
      img: 'clothes.jpg',
      fullImg: 'shopping.jpg'
    },
    {
      title: 'Dunnit',
      description: 'A web-based task management application that enables users to create, update, and delete personal to-do items. The system supports task categorization, status tracking, and due date reminders. It includes user authentication for personalized task storage, a responsive and intuitive interface for efficient interaction, and real-time updates for a smooth user experience. The application is designed with a modular architecture for scalability and maintainability',
      img: 'clock.jpg',
      fullImg: 'todo.jpg'
    }
  ];

  selectedProject: any = null;

  openModal(project: any) {
    this.selectedProject = project;
  }

  closeModal() {
    this.selectedProject = null;
  }
}
