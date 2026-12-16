import {Page} from '@playwright/test'
import { step } from '../helpers/test-step-decorator'
import { HelperBase } from './helper-base'

export class NavigationBase extends HelperBase{

    constructor(page: Page) {
        super(page)
    }

    
}