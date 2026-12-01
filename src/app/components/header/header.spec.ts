import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Header } from './header';

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should emit addTask when the add button is clicked', () => {
    const addTaskSpy = vi.fn();
    component.addTask.subscribe(addTaskSpy);

    const addButton = (fixture.nativeElement as HTMLElement).querySelector(
      '.dashboard-header__add',
    ) as HTMLButtonElement;
    addButton.click();

    expect(addTaskSpy).toHaveBeenCalledTimes(1);
  });
});

