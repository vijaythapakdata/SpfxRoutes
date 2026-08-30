import * as React from 'react';
import * as ReactDom from 'react-dom';
import { Version } from '@microsoft/sp-core-library';
import {
  type IPropertyPaneConfiguration,
  PropertyPaneTextField
} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';
// import { IReadonlyTheme } from '@microsoft/sp-component-base';

import * as strings from 'ReduxDemoWebPartStrings';
// import ReduxDemo from './components/ReduxDemo';
import { IReduxDemoProps } from './components/IReduxDemoProps';
import App from './components/App';

export interface IReduxDemoWebPartProps {
  description: string;
}

export default class ReduxDemoWebPart extends BaseClientSideWebPart<IReduxDemoWebPartProps> {

 

  public render(): void {
    const element: React.ReactElement<IReduxDemoProps> = React.createElement(
      App,
      {
        description: this.properties.description,
        
      }
    );

    ReactDom.render(element, this.domElement);
  }

  protected onDispose(): void {
    ReactDom.unmountComponentAtNode(this.domElement);
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: [
        {
          header: {
            description: strings.PropertyPaneDescription
          },
          groups: [
            {
              groupName: strings.BasicGroupName,
              groupFields: [
                PropertyPaneTextField('description', {
                  label: strings.DescriptionFieldLabel
                })
              ]
            }
          ]
        }
      ]
    };
  }
}
